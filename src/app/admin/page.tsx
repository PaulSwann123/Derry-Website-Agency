import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getMetrics } from "@/lib/metrics";
import { Badge, Empty, PageTitle, Panel, gbp, ukDate } from "@/components/app/AppShell";

export default async function AdminHome() {
  const { supabase } = await requireAdmin();
  const [m, enquiries, quotes, tickets, projects] = await Promise.all([
    getMetrics(supabase),
    supabase.from("enquiries").select("id, name, subject, created_at, status").order("created_at", { ascending: false }).limit(5),
    supabase.from("quote_requests").select("id, reference, business_name, dev_package, status, created_at").order("created_at", { ascending: false }).limit(5),
    supabase.from("tickets").select("id", { count: "exact", head: true }).in("status", ["open", "in_progress"]),
    supabase.from("projects").select("id", { count: "exact", head: true }).neq("status", "launched"),
  ]);
  const stats = [
    { label: "Monthly recurring revenue", value: gbp(m.mrrPence), href: "/admin/subscriptions" },
    { label: "Total revenue (paid)", value: gbp(m.totalRevenuePence), href: "/admin/invoices" },
    { label: "Outstanding invoices", value: gbp(m.outstandingPence), href: "/admin/invoices" },
    { label: "Active subscriptions", value: String(m.activeSubscriptions), href: "/admin/subscriptions" },
    { label: "Active projects", value: String(projects.count ?? 0), href: "/admin/projects" },
    { label: "Open tickets", value: String(tickets.count ?? 0), href: "/admin/tickets" },
  ];
  return (
    <>
      <PageTitle title="Overview" intro="Revenue figures reflect Stripe-confirmed payments and subscriptions only." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 hover:border-ink">
            <p className="text-sm text-slate">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{s.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Latest quotation requests" actions={<Link href="/admin/quotes" className="text-sm text-electric-600 hover:underline">All</Link>}>
          {quotes.data?.length ? (
            <ul className="divide-y divide-line text-sm">
              {quotes.data.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span><span className="font-medium">{q.business_name}</span> <span className="text-slate">· {q.dev_package} · {ukDate(q.created_at)}</span></span>
                  <Badge value={q.status} />
                </li>
              ))}
            </ul>
          ) : <Empty>No quotation requests yet.</Empty>}
        </Panel>
        <Panel title="Latest enquiries" actions={<Link href="/admin/enquiries" className="text-sm text-electric-600 hover:underline">All</Link>}>
          {enquiries.data?.length ? (
            <ul className="divide-y divide-line text-sm">
              {enquiries.data.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span><span className="font-medium">{e.name}</span> <span className="text-slate">· {e.subject}</span></span>
                  <Badge value={e.status} />
                </li>
              ))}
            </ul>
          ) : <Empty>No enquiries yet.</Empty>}
        </Panel>
      </div>
    </>
  );
}
