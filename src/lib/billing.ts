import "server-only";
import type Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Profile } from "@/lib/auth";

/** Returns the client's Stripe customer ID, creating the customer on first use. */
export async function ensureStripeCustomer(stripe: Stripe, userId: string, email: string, profile: Profile | null) {
  if (profile?.stripe_customer_id) return profile.stripe_customer_id;
  const customer = await stripe.customers.create(
    {
      email,
      name: profile?.full_name || undefined,
      metadata: { client_id: userId, business_name: profile?.business_name ?? "" },
    },
    { idempotencyKey: `customer-${userId}` },
  );
  // stripe_customer_id is not client-writable, so store it with the service role.
  await createAdminClient().from("profiles").update({ stripe_customer_id: customer.id }).eq("id", userId);
  return customer.id;
}
