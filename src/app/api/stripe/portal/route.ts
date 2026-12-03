import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/config";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { ensureStripeCustomer } from "@/lib/billing";
import { sameOrigin } from "@/lib/api";
import { site } from "@/content/site";
import type { Profile } from "@/lib/auth";

/**
 * Opens the Stripe Customer Billing Portal, where clients update payment
 * details, download invoices, switch hosting plan (upgrade/downgrade) and
 * cancel. Configure allowed actions in Stripe → Settings → Billing → Customer portal.
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return new NextResponse("Forbidden", { status: 403 });
  if (!isSupabaseConfigured || !isStripeConfigured()) {
    return NextResponse.redirect(`${site.url}/portal/billing?error=payments_not_configured`, { status: 303 });
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(`${site.url}/login?next=/portal/billing`, { status: 303 });
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();
  try {
    const stripe = getStripe();
    const customer = await ensureStripeCustomer(stripe, user.id, user.email!, profile);
    const session = await stripe.billingPortal.sessions.create({ customer, return_url: `${site.url}/portal/billing` });
    return NextResponse.redirect(session.url, { status: 303 });
  } catch (err) {
    console.error("billing portal error", err instanceof Error ? err.message : err);
    return NextResponse.redirect(`${site.url}/portal/billing?error=portal_failed`, { status: 303 });
  }
}
