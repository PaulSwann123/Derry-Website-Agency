import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const LIVE = ["active", "trialing", "past_due"];

/** Revenue metrics computed from Stripe-confirmed records only. */
export async function getMetrics(supabase: SupabaseClient) {
  const [subs, paid, open] = await Promise.all([
    supabase.from("subscriptions").select("plan, status, unit_amount_pence"),
    supabase.from("invoices").select("amount_pence, paid_at, kind").eq("status", "paid"),
    supabase.from("invoices").select("amount_pence").eq("status", "open"),
  ]);
  const live = (subs.data ?? []).filter((s) => LIVE.includes(s.status));
  return {
    mrrPence: live.reduce((a, s) => a + (s.unit_amount_pence ?? 0), 0),
    activeSubscriptions: live.length,
    subsByPlan: ["basic", "business", "premium"].map((p) => ({ plan: p, count: live.filter((s) => s.plan === p).length })),
    totalRevenuePence: (paid.data ?? []).reduce((a, i) => a + i.amount_pence, 0),
    outstandingPence: (open.data ?? []).reduce((a, i) => a + i.amount_pence, 0),
    paidInvoices: paid.data ?? [],
  };
}
