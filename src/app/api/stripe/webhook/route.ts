import type Stripe from "stripe";
import { getStripe, planFromPriceId } from "@/lib/stripe";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";

/**
 * Stripe webhook endpoint: POST /api/stripe/webhook
 * - Verifies the Stripe signature using STRIPE_WEBHOOK_SECRET (raw body).
 * - Idempotent: every event ID is recorded and processed once.
 * - The ONLY place payment and subscription state is written. Nothing is
 *   marked paid from a browser redirect.
 *
 * Subscribe to: checkout.session.completed, checkout.session.async_payment_succeeded,
 * checkout.session.async_payment_failed, customer.subscription.created,
 * customer.subscription.updated, customer.subscription.deleted,
 * invoice.finalized, invoice.paid, invoice.payment_failed, invoice.voided
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY || !isServiceRoleConfigured()) {
    return new Response("Webhook not configured", { status: 503 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  const stripe = getStripe();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
  } catch (err) {
    console.error("webhook signature verification failed", err instanceof Error ? err.message : err);
    return new Response("Invalid signature", { status: 400 });
  }

  const db = createAdminClient();
  const { error: dupe } = await db.from("stripe_events").insert({ id: event.id, type: event.type });
  if (dupe) {
    if (dupe.code === "23505") return Response.json({ received: true, duplicate: true });
    console.error("stripe_events insert failed", dupe.message);
    return new Response("Database error", { status: 500 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const s = event.data.object;
        if (s.mode === "payment" && s.payment_status === "paid" && s.metadata?.invoice_id) {
          await db
            .from("invoices")
            .update({
              status: "paid",
              paid_at: new Date().toISOString(),
              stripe_checkout_session_id: s.id,
              stripe_payment_intent_id: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id ?? null,
              stripe_invoice_id: typeof s.invoice === "string" ? s.invoice : s.invoice?.id ?? null,
            })
            .eq("id", s.metadata.invoice_id)
            .eq("status", "open");
        }
        if (s.mode === "subscription" && s.subscription) {
          const sub = await stripe.subscriptions.retrieve(typeof s.subscription === "string" ? s.subscription : s.subscription.id);
          await upsertSubscription(db, sub);
        }
        break;
      }
      case "checkout.session.async_payment_failed":
        console.warn("async payment failed for session", event.data.object.id);
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
        await upsertSubscription(db, event.data.object);
        break;
      case "invoice.finalized":
      case "invoice.paid":
      case "invoice.payment_failed":
      case "invoice.voided":
        await recordStripeInvoice(db, event.data.object);
        break;
      default:
        break;
    }
  } catch (err) {
    // Remove the idempotency record so Stripe's retry is processed.
    await db.from("stripe_events").delete().eq("id", event.id);
    console.error(`webhook handler failed for ${event.type}`, err instanceof Error ? err.message : err);
    return new Response("Handler error", { status: 500 });
  }
  return Response.json({ received: true });
}

type Db = ReturnType<typeof createAdminClient>;

async function clientIdForCustomer(db: Db, customerId: string, fallback?: string | null) {
  if (fallback) return fallback;
  const { data } = await db.from("profiles").select("id").eq("stripe_customer_id", customerId).maybeSingle();
  return data?.id ?? null;
}

async function upsertSubscription(db: Db, sub: Stripe.Subscription) {
  const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const item = sub.items.data[0];
  const plan = planFromPriceId(item?.price.id) ?? (sub.metadata?.plan as "basic" | "business" | "premium" | undefined) ?? null;
  const clientId = await clientIdForCustomer(db, customerId, sub.metadata?.client_id);
  const { error } = await db.from("subscriptions").upsert(
    {
      stripe_subscription_id: sub.id,
      stripe_customer_id: customerId,
      client_id: clientId,
      plan,
      status: sub.status,
      unit_amount_pence: item?.price.unit_amount ?? null,
      current_period_end: item?.current_period_end ? new Date(item.current_period_end * 1000).toISOString() : null,
      cancel_at_period_end: sub.cancel_at_period_end,
    },
    { onConflict: "stripe_subscription_id" },
  );
  if (error) throw new Error(error.message);
}

async function recordStripeInvoice(db: Db, inv: Stripe.Invoice) {
  const subscriptionRef = inv.parent?.subscription_details?.subscription;
  // One-time development invoices created by Checkout are matched via metadata and
  // already handled in checkout.session.completed — just attach the hosted URL.
  if (inv.metadata?.invoice_id) {
    await db
      .from("invoices")
      .update({ stripe_invoice_id: inv.id, hosted_invoice_url: inv.hosted_invoice_url ?? null, invoice_pdf_url: inv.invoice_pdf ?? null })
      .eq("id", inv.metadata.invoice_id);
    return;
  }
  if (!subscriptionRef || !inv.id) return;

  const customerId = typeof inv.customer === "string" ? inv.customer : inv.customer?.id;
  if (!customerId) return;
  const clientId = await clientIdForCustomer(db, customerId);
  if (!clientId) {
    console.warn("no client for Stripe customer", customerId);
    return;
  }
  const status =
    inv.status === "paid" ? "paid" : inv.status === "void" ? "void" : inv.status === "uncollectible" ? "uncollectible" : inv.status === "draft" ? "draft" : "open";
  const amount = inv.status === "paid" ? inv.amount_paid : inv.amount_due;
  if (!amount) return; // e.g. £0 proration invoices
  const { error } = await db.from("invoices").upsert(
    {
      client_id: clientId,
      kind: "subscription",
      description: inv.lines.data[0]?.description ?? "Website hosting subscription",
      amount_pence: amount,
      currency: inv.currency,
      status,
      due_date: inv.due_date ? new Date(inv.due_date * 1000).toISOString().slice(0, 10) : null,
      stripe_invoice_id: inv.id,
      hosted_invoice_url: inv.hosted_invoice_url ?? null,
      invoice_pdf_url: inv.invoice_pdf ?? null,
      paid_at: inv.status === "paid" && inv.status_transitions.paid_at ? new Date(inv.status_transitions.paid_at * 1000).toISOString() : null,
    },
    { onConflict: "stripe_invoice_id" },
  );
  if (error) throw new Error(error.message);
}
