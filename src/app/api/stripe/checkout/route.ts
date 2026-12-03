import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/config";
import { getStripe, hostingPriceId, isStripeConfigured } from "@/lib/stripe";
import { ensureStripeCustomer } from "@/lib/billing";
import { createAdminClient } from "@/lib/supabase/admin";
import { sameOrigin } from "@/lib/api";
import { site } from "@/content/site";
import type { Profile } from "@/lib/auth";

/**
 * Creates a Stripe Checkout Session. Accepts a normal HTML form POST and
 * responds with a 303 redirect to Stripe (or back to the portal on error).
 *  - kind=invoice      → one-time development payment or deposit for an invoice the client owns.
 *                        The AMOUNT IS READ FROM THE DATABASE, never from the request.
 *  - kind=subscription → monthly hosting plan, using a server-side Stripe Price ID.
 */
const schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("invoice"), invoiceId: z.uuid() }),
  z.object({ kind: z.literal("subscription"), plan: z.enum(["basic", "business", "premium"]) }),
]);

const back = (path: string, error: string) =>
  NextResponse.redirect(`${site.url}${path}?error=${encodeURIComponent(error)}`, { status: 303 });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return new NextResponse("Forbidden", { status: 403 });
  if (!isSupabaseConfigured) return back("/portal/billing", "not_configured");
  if (!isStripeConfigured()) return back("/portal/billing", "payments_not_configured");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(`${site.url}/login?next=/portal/billing`, { status: 303 });

  const parsed = schema.safeParse(Object.fromEntries(await request.formData()));
  if (!parsed.success) return back("/portal/billing", "invalid_request");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();
  const stripe = getStripe();

  try {
    const customer = await ensureStripeCustomer(stripe, user.id, user.email!, profile);

    if (parsed.data.kind === "invoice") {
      // RLS guarantees the invoice belongs to this user.
      const { data: invoice } = await supabase
        .from("invoices")
        .select("id, description, amount_pence, currency, status, kind")
        .eq("id", parsed.data.invoiceId)
        .single();
      if (!invoice || invoice.status !== "open" || invoice.kind === "subscription") return back("/portal/billing", "invoice_unavailable");

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: invoice.currency,
              unit_amount: invoice.amount_pence,
              product_data: { name: invoice.description },
            },
          },
        ],
        invoice_creation: { enabled: true, invoice_data: { metadata: { invoice_id: invoice.id } } },
        payment_intent_data: { metadata: { invoice_id: invoice.id, client_id: user.id } },
        metadata: { invoice_id: invoice.id, client_id: user.id, kind: invoice.kind },
        success_url: `${site.url}/portal/billing?paid=1`,
        cancel_url: `${site.url}/portal/billing?cancelled=1`,
      });
      await createAdminClient().from("invoices").update({ stripe_checkout_session_id: session.id }).eq("id", invoice.id);
      return NextResponse.redirect(session.url!, { status: 303 });
    }

    // Hosting subscription
    const price = hostingPriceId(parsed.data.plan);
    if (!price) return back("/portal/billing", "plan_not_configured");
    const { data: existing } = await supabase
      .from("subscriptions")
      .select("id")
      .eq("client_id", user.id)
      .in("status", ["active", "trialing", "past_due", "incomplete"])
      .limit(1);
    if (existing && existing.length > 0) return back("/portal/billing", "already_subscribed");

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer,
      line_items: [{ price, quantity: 1 }],
      subscription_data: { metadata: { client_id: user.id, plan: parsed.data.plan } },
      metadata: { client_id: user.id, plan: parsed.data.plan },
      success_url: `${site.url}/portal/billing?subscribed=1`,
      cancel_url: `${site.url}/portal/billing?cancelled=1`,
    });
    return NextResponse.redirect(session.url!, { status: 303 });
  } catch (err) {
    console.error("checkout error", err instanceof Error ? err.message : err);
    return back("/portal/billing", "checkout_failed");
  }
}
