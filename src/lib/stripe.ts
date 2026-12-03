import "server-only";
import Stripe from "stripe";
import type { HostingPlanId } from "@/content/hosting";

/** Server-only Stripe client. The secret key never reaches the browser. */
export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe is not configured");
  return new Stripe(key, { appInfo: { name: "Derry Website Agency" } });
}

export const isStripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

export function hostingPriceId(plan: HostingPlanId): string | undefined {
  return {
    basic: process.env.STRIPE_PRICE_HOSTING_BASIC,
    business: process.env.STRIPE_PRICE_HOSTING_BUSINESS,
    premium: process.env.STRIPE_PRICE_HOSTING_PREMIUM,
  }[plan] || undefined;
}

export function planFromPriceId(priceId: string | undefined | null): HostingPlanId | null {
  if (!priceId) return null;
  if (priceId === process.env.STRIPE_PRICE_HOSTING_BASIC) return "basic";
  if (priceId === process.env.STRIPE_PRICE_HOSTING_BUSINESS) return "business";
  if (priceId === process.env.STRIPE_PRICE_HOSTING_PREMIUM) return "premium";
  return null;
}
