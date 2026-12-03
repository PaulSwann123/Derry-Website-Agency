import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { Badge, Empty, Notice, PageTitle, Panel, gbp, ukDate } from "@/components/app/AppShell";
import { getHostingPlan } from "@/content/hosting";

export default async function PortalHome({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireUser();
  const [{ data: projects }, { data: invoices }, { data: subs }, { data: tickets }] = await Promise.all([
    supabase.from("projects").select("id, name, status, progress, target_launch_date").order("created_at", { ascending: false }),
    supabase.from("invoices").select("id, amount_pence, status").eq("status", "open"),
    supabase.from("subscriptions").select("plan, status, current_period_end").in("status", ["active", "trialing", "past_due"]).limit(1),
    supabase.from("tickets").select("id").not("status", "in", "(resolved,closed)"),
  ]);
  const sub = subs?.[0];
  const outstanding = (invoices ?? []).reduce((a, i) => a + i.amount_pence, 0);

  return (
    <>
      {sp.error === "forbidden" && <Notice type="error">You don’t have permission to view that page.</Notice>}
      {sp.updated === "password" && <Notice type="success">Your password has been updated.</Notice>}
      <PageTitle title={`Welcome${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`} intro="Here’s an overview of your account." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Panel>
          <p className="text-sm text-slate">Outstanding invoices</p>
          <p className="mt-1 text-2xl font-semibold">{gbp(outstanding)}</p>
          <Link href="/portal/billing" className="mt-2 inline-block text-sm text-electric-600 hover:underline">View invoices</Link>
        </Panel>
        <Panel>
          <p className="text-sm text-slate">Hosting plan</p>
          <p className="mt-1 text-2xl font-semibold">{sub ? getHostingPlan(sub.plan)?.name ?? "Active" : "None"}</p>
          <Link href="/portal/billing" className="mt-2 inline-block text-sm text-electric-600 hover:underline">{sub ? "Manage hosting" : "Choose a plan"}</Link>
        </Panel>
        <Panel>
          <p className="text-sm text-slate">Open support tickets</p>
          <p className="mt-1 text-2xl font-semibold">{tickets?.length ?? 0}</p>
          <Link href="/portal/support" className="mt-2 inline-block text-sm text-electric-600 hover:underline">Get support</Link>
        </Panel>
      </div>
      <div className="mt-6">
        <Panel title="Your projects">
          {projects && projects.length > 0 ? (
            <ul className="divide-y divide-line">
              {projects.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-slate">Target launch: {ukDate(p.target_launch_date)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-40" aria-label={`${p.progress}% complete`}>
                      <div className="h-1.5 rounded-full bg-line"><div className="h-1.5 rounded-full bg-electric-500" style={{ width: `${p.progress}%` }} /></div>
                      <p className="mt-1 text-xs text-slate">{p.progress}% complete</p>
                    </div>
                    <Badge value={p.status} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>
              No projects yet. Once your quotation is accepted, we’ll set up your project here.{" "}
              <Link href="/request-a-quote" className="text-electric-600 underline">Request a quote</Link>
            </Empty>
          )}
        </Panel>
      </div>
    </>
  );
}
