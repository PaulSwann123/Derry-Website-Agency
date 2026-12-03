import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, Empty, PageTitle, Panel, ukDate } from "@/components/app/AppShell";
import { postProjectUpdate, updateProject, updateRequestStatus } from "../../actions";

const statuses = ["consultation", "requirements", "design", "development", "review", "launched", "on_hold"];

export default async function AdminProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: p } = await supabase.from("projects").select("*, profiles(id, full_name, business_name)").eq("id", id).maybeSingle();
  if (!p) notFound();
  const [updates, requests] = await Promise.all([
    supabase.from("project_updates").select("*").eq("project_id", id).order("created_at", { ascending: false }),
    supabase.from("requests").select("*").eq("project_id", id).order("created_at", { ascending: false }),
  ]);
  const client = Array.isArray(p.profiles) ? p.profiles[0] : p.profiles;
  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/projects" className="text-electric-600 hover:underline">← Projects</Link></p>
      <PageTitle title={p.name} intro={client ? `Client: ${client.business_name || client.full_name}` : undefined} actions={<Badge value={p.status} />} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Project details">
          <ActionForm action={updateProject} resetOnSuccess={false}>
            <input type="hidden" name="id" value={p.id} />
            <div><label htmlFor="name" className="field-label">Name</label><input id="name" name="name" defaultValue={p.name} required className="field" /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="status" className="field-label">Stage</label><select id="status" name="status" defaultValue={p.status} className="field">{statuses.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}</select></div>
              <div><label htmlFor="progress" className="field-label">Progress (%)</label><input id="progress" name="progress" type="number" min={0} max={100} defaultValue={p.progress} className="field" /></div>
              <div><label htmlFor="start_date" className="field-label">Start date</label><input id="start_date" name="start_date" type="date" defaultValue={p.start_date ?? ""} className="field" /></div>
              <div><label htmlFor="target_launch_date" className="field-label">Target launch</label><input id="target_launch_date" name="target_launch_date" type="date" defaultValue={p.target_launch_date ?? ""} className="field" /></div>
              <div><label htmlFor="preview_url" className="field-label">Preview URL</label><input id="preview_url" name="preview_url" type="url" defaultValue={p.preview_url ?? ""} className="field" /></div>
              <div><label htmlFor="live_url" className="field-label">Live URL</label><input id="live_url" name="live_url" type="url" defaultValue={p.live_url ?? ""} className="field" /></div>
              <div><label htmlFor="total_price_gbp" className="field-label">Agreed price (£)</label><input id="total_price_gbp" name="total_price_gbp" type="number" step="0.01" min="0" defaultValue={p.total_price_gbp ?? ""} className="field" /></div>
            </div>
            <div><label htmlFor="client_notes" className="field-label">Notes visible to client</label><textarea id="client_notes" name="client_notes" rows={3} defaultValue={p.client_notes ?? ""} className="field" /></div>
            <div><SubmitButton>Save project</SubmitButton></div>
          </ActionForm>
        </Panel>
        <div className="grid content-start gap-6">
          <Panel title="Post a progress update">
            <ActionForm action={postProjectUpdate}>
              <input type="hidden" name="project_id" value={p.id} />
              <label htmlFor="message" className="sr-only">Update</label>
              <textarea id="message" name="message" rows={3} required className="field" placeholder="e.g. Homepage design ready for your review." />
              <div><SubmitButton pendingText="Posting…">Post update</SubmitButton></div>
            </ActionForm>
            <ul className="mt-5 space-y-3 border-l border-line pl-4 text-sm">
              {updates.data?.map((u) => <li key={u.id}><p className="text-xs text-slate">{ukDate(u.created_at)}</p><p className="whitespace-pre-line">{u.message}</p></li>)}
            </ul>
          </Panel>
          <Panel title="Client requirements & change requests">
            {requests.data?.length ? (
              <ul className="divide-y divide-line text-sm">
                {requests.data.map((r) => (
                  <li key={r.id} className="py-3">
                    <div className="flex items-center justify-between gap-3"><p className="font-medium">{r.title}</p><Badge value={r.status} /></div>
                    <p className="text-xs text-slate">{r.kind} · {ukDate(r.created_at)}</p>
                    <p className="mt-1 whitespace-pre-line">{r.details}</p>
                    <form action={updateRequestStatus} className="mt-2 flex gap-2">
                      <input type="hidden" name="id" value={r.id} /><input type="hidden" name="project_id" value={p.id} />
                      <label htmlFor={`rs-${r.id}`} className="sr-only">Status</label>
                      <select id={`rs-${r.id}`} name="status" defaultValue={r.status} className="field py-1 text-xs"><option value="open">Open</option><option value="in_progress">In progress</option><option value="done">Done</option><option value="declined">Declined</option></select>
                      <button className="btn-outline px-2.5 py-1 text-xs">Update</button>
                    </form>
                  </li>
                ))}
              </ul>
            ) : <Empty>No requests for this project.</Empty>}
          </Panel>
        </div>
      </div>
    </>
  );
}
