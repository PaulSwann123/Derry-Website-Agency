import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, Empty, PageTitle, Panel, gbp, ukDate } from "@/components/app/AppShell";
import { devPackages } from "@/content/pricing";
import { getHostingPlan } from "@/content/hosting";
import { createInvoice, createProject, updateCustomer } from "../../actions";

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: c } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const [projects, invoices, subs, tickets] = await Promise.all([
    supabase.from("projects").select("id, name, status, progress").eq("client_id", id).order("created_at", { ascending: false }),
    supabase.from("invoices").select("*").eq("client_id", id).order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*").eq("client_id", id),
    supabase.from("tickets").select("id, subject, status").eq("client_id", id).order("created_at", { ascending: false }),
  ]);

  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/customers" className="text-electric-600 hover:underline">← Customers</Link></p>
      <PageTitle title={c.full_name || c.email || "Customer"} intro={`${c.business_name ?? ""} ${c.email ? `· ${c.email}` : ""}`} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Customer details">
          <ActionForm action={updateCustomer} resetOnSuccess={false}>
            <input type="hidden" name="id" value={c.id} />
            <div><label htmlFor="full_name" className="field-label">Full name</label><input id="full_name" name="full_name" defaultValue={c.full_name ?? ""} className="field" /></div>
            <div><label htmlFor="business_name" className="field-label">Business</label><input id="business_name" name="business_name" defaultValue={c.business_name ?? ""} className="field" /></div>
            <div><label htmlFor="phone" className="field-label">Telephone</label><input id="phone" name="phone" defaultValue={c.phone ?? ""} className="field" /></div>
            <p className="text-xs text-slate">Stripe customer: {c.stripe_customer_id ?? "not yet created"}</p>
            <div><SubmitButton>Save</SubmitButton></div>
          </ActionForm>
        </Panel>
        <Panel title="Projects">
          {projects.data?.length ? (
            <ul className="mb-6 divide-y divide-line text-sm">
              {projects.data.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-2.5">
                  <Link href={`/admin/projects/${p.id}`} className="font-medium text-electric-600 hover:underline">{p.name}</Link>
                  <span className="flex items-center gap-2 text-slate">{p.progress}% <Badge value={p.status} /></span>
                </li>
              ))}
            </ul>
          ) : <p className="mb-6 text-sm text-slate">No projects yet.</p>}
          <h3 className="mb-3 text-sm font-semibold">Create project</h3>
          <ActionForm action={createProject}>
            <input type="hidden" name="client_id" value={c.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="pname" className="field-label">Project name</label><input id="pname" name="name" required className="field" /></div>
              <div><label htmlFor="ppkg" className="field-label">Package</label><select id="ppkg" name="package" className="field"><option value="">—</option>{devPackages.map((p) => <option key={p.id}>{p.name}</option>)}</select></div>
              <div><label htmlFor="pstart" className="field-label">Start date</label><input id="pstart" name="start_date" type="date" className="field" /></div>
              <div><label htmlFor="ptarget" className="field-label">Target launch</label><input id="ptarget" name="target_launch_date" type="date" className="field" /></div>
              <div><label htmlFor="pprice" className="field-label">Agreed price (£)</label><input id="pprice" name="total_price_gbp" type="number" step="0.01" min="0" className="field" /></div>
            </div>
            <div><SubmitButton>Create project</SubmitButton></div>
          </ActionForm>
        </Panel>
        <Panel title="Invoices">
          {invoices.data?.length ? (
            <ul className="mb-6 divide-y divide-line text-sm">
              {invoices.data.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3 py-2.5"><span>{i.description} <span className="text-slate">· {i.kind}</span></span><span className="flex items-center gap-2">{gbp(i.amount_pence)} <Badge value={i.status} /></span></li>
              ))}
            </ul>
          ) : <p className="mb-6 text-sm text-slate">No invoices yet.</p>}
          <h3 className="mb-3 text-sm font-semibold">Create payment request</h3>
          <ActionForm action={createInvoice}>
            <input type="hidden" name="client_id" value={c.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="ikind" className="field-label">Type</label><select id="ikind" name="kind" className="field"><option value="deposit">Deposit</option><option value="balance">Balance</option><option value="one_time">One-time payment</option></select></div>
              <div><label htmlFor="iproj" className="field-label">Project</label><select id="iproj" name="project_id" className="field"><option value="">—</option>{projects.data?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
              <div className="sm:col-span-2"><label htmlFor="idesc" className="field-label">Description</label><input id="idesc" name="description" required className="field" placeholder="e.g. Business website — 50% deposit" /></div>
              <div><label htmlFor="iamt" className="field-label">Amount (£)</label><input id="iamt" name="amount_gbp" type="number" step="0.01" min="0.5" required className="field" /></div>
              <div><label htmlFor="idue" className="field-label">Due date</label><input id="idue" name="due_date" type="date" className="field" /></div>
            </div>
            <div><SubmitButton>Create invoice</SubmitButton></div>
          </ActionForm>
        </Panel>
        <div className="grid content-start gap-6">
          <Panel title="Hosting subscriptions">
            {subs.data?.length ? (
              <ul className="divide-y divide-line text-sm">{subs.data.map((s) => <li key={s.id} className="flex justify-between py-2.5"><span>{getHostingPlan(s.plan)?.name ?? s.plan}</span><span className="flex items-center gap-2">{gbp(s.unit_amount_pence)}/mo <Badge value={s.status} /></span></li>)}</ul>
            ) : <Empty>No subscriptions.</Empty>}
          </Panel>
          <Panel title="Support tickets">
            {tickets.data?.length ? (
              <ul className="divide-y divide-line text-sm">{tickets.data.map((t) => <li key={t.id} className="flex justify-between py-2.5"><Link href={`/admin/tickets/${t.id}`} className="text-electric-600 hover:underline">{t.subject}</Link><Badge value={t.status} /></li>)}</ul>
            ) : <Empty>No tickets.</Empty>}
          </Panel>
        </div>
      </div>
      <p className="mt-6 text-xs text-slate">Joined {ukDate(c.created_at)}</p>
    </>
  );
}
