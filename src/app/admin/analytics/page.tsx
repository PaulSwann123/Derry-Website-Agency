import { requireAdmin } from "@/lib/auth";
import { getMetrics } from "@/lib/metrics";
import { PageTitle, Panel, gbp } from "@/components/app/AppShell";
import { getDevPackage } from "@/content/pricing";
import { getHostingPlan } from "@/content/hosting";

function lastMonths(n: number) {
  const out: { key: string; label: string }[] = [];
  const d = new Date();
  d.setDate(1);
  for (let i = n - 1; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push({ key: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`, label: m.toLocaleDateString("en-GB", { month: "short", year: "2-digit" }) });
  }
  return out;
}

function Bars({ rows, format = (v: number) => String(v), label }: { rows: { label: string; value: number }[]; format?: (v: number) => string; label: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">{label}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row" className="w-28 py-1.5 pr-3 text-left font-normal text-slate">{r.label}</th>
            <td className="py-1.5">
              <div className="h-2.5 rounded-sm bg-electric-500" style={{ width: `${(r.value / max) * 100}%`, minWidth: r.value ? 4 : 0 }} aria-hidden="true" />
            </td>
            <td className="w-24 py-1.5 pl-3 text-right font-medium tabular-nums">{format(r.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function AnalyticsPage() {
  const { supabase } = await requireAdmin();
  const since = new Date();
  since.setMonth(since.getMonth() - 11, 1);
  const [m, quotes, enquiries] = await Promise.all([
    getMetrics(supabase),
    supabase.from("quote_requests").select("created_at, dev_package, hosting_package, status").gte("created_at", since.toISOString()),
    supabase.from("enquiries").select("created_at").gte("created_at", since.toISOString()),
  ]);
  const months = lastMonths(12);
  const byMonth = (rows: { created_at: string }[] | null) =>
    months.map((mo) => ({ label: mo.label, value: (rows ?? []).filter((r) => r.created_at.startsWith(mo.key)).length }));
  const revenueByMonth = months.map((mo) => ({
    label: mo.label,
    value: m.paidInvoices.filter((i) => i.paid_at?.startsWith(mo.key)).reduce((a, i) => a + i.amount_pence, 0),
  }));
  const q = quotes.data ?? [];
  const accepted = q.filter((x) => x.status === "accepted").length;
  const count = (key: "dev_package" | "hosting_package", v: string) => q.filter((x) => x[key] === v).length;

  return (
    <>
      <PageTitle title="Business analytics" intro="Last 12 months, from your own database. Website traffic analytics (if enabled) are in Google Analytics." />
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Panel><p className="text-sm text-slate">Quote requests</p><p className="text-2xl font-semibold">{q.length}</p></Panel>
        <Panel><p className="text-sm text-slate">Accepted</p><p className="text-2xl font-semibold">{accepted}</p></Panel>
        <Panel><p className="text-sm text-slate">Quote conversion</p><p className="text-2xl font-semibold">{q.length ? `${Math.round((accepted / q.length) * 100)}%` : "—"}</p></Panel>
        <Panel><p className="text-sm text-slate">MRR</p><p className="text-2xl font-semibold">{gbp(m.mrrPence)}</p></Panel>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Revenue received by month"><Bars label="Revenue by month" rows={revenueByMonth} format={(v) => gbp(v)} /></Panel>
        <Panel title="Quote requests by month"><Bars label="Quote requests by month" rows={byMonth(q)} /></Panel>
        <Panel title="Enquiries by month"><Bars label="Enquiries by month" rows={byMonth(enquiries.data)} /></Panel>
        <Panel title="Requested development package">
          <Bars label="Requested development package" rows={["starter", "business", "professional", "ecommerce", "custom", "unsure"].map((p) => ({ label: getDevPackage(p)?.name ?? "Not sure", value: count("dev_package", p) }))} />
        </Panel>
        <Panel title="Requested hosting package">
          <Bars label="Requested hosting package" rows={["basic", "business", "premium", "none", "unsure"].map((p) => ({ label: getHostingPlan(p)?.name.replace(" Hosting", "") ?? (p === "none" ? "None" : "Not sure"), value: count("hosting_package", p) }))} />
        </Panel>
        <Panel title="Active subscriptions by plan">
          <Bars label="Active subscriptions by plan" rows={m.subsByPlan.map((s) => ({ label: getHostingPlan(s.plan)?.name.replace(" Hosting", "") ?? s.plan, value: s.count }))} />
        </Panel>
      </div>
    </>
  );
}
