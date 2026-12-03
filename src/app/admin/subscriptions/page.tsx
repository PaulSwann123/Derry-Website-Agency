import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getMetrics } from "@/lib/metrics";
import { Badge, Empty, PageTitle, Panel, gbp, ukDate } from "@/components/app/AppShell";
import { getHostingPlan } from "@/content/hosting";

export default async function SubscriptionsPage() {
  const { supabase } = await requireAdmin();
  const [m, { data }] = await Promise.all([
    getMetrics(supabase),
    supabase.from("subscriptions").select("*, profiles(id, full_name, business_name)").order("created_at", { ascending: false }),
  ]);
  return (
    <>
      <PageTitle title="Hosting subscriptions" intro="Synchronised from Stripe via webhooks. Refunds and manual changes are made in the Stripe dashboard." />
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Panel><p className="text-sm text-slate">MRR</p><p className="text-2xl font-semibold">{gbp(m.mrrPence)}</p></Panel>
        {m.subsByPlan.map((p) => <Panel key={p.plan}><p className="text-sm text-slate">{getHostingPlan(p.plan)?.name}</p><p className="text-2xl font-semibold">{p.count}</p></Panel>)}
      </div>
      {!data?.length ? <Empty>No subscriptions yet.</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="border-b border-line text-left text-slate"><th className="p-3 font-medium">Client</th><th className="p-3 font-medium">Plan</th><th className="p-3 font-medium">Monthly</th><th className="p-3 font-medium">Period end</th><th className="p-3 font-medium">Status</th><th className="p-3 font-medium">Stripe</th></tr></thead>
            <tbody>
              {data.map((s) => {
                const c = Array.isArray(s.profiles) ? s.profiles[0] : s.profiles;
                return (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className="p-3">{c ? <Link href={`/admin/customers/${c.id}`} className="text-electric-600 hover:underline">{c.business_name || c.full_name}</Link> : "Unlinked"}</td>
                    <td className="p-3">{getHostingPlan(s.plan)?.name ?? s.plan ?? "—"}</td>
                    <td className="p-3">{gbp(s.unit_amount_pence)}</td>
                    <td className="p-3">{ukDate(s.current_period_end)}{s.cancel_at_period_end && <span className="ml-1 text-xs text-red-700">(cancelling)</span>}</td>
                    <td className="p-3"><Badge value={s.status} /></td>
                    <td className="p-3"><a className="text-xs text-electric-600 underline" href={`https://dashboard.stripe.com/subscriptions/${s.stripe_subscription_id}`} target="_blank" rel="noopener noreferrer">Open</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
