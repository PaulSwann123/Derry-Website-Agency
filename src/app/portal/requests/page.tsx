import { requireUser } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, Empty, PageTitle, Panel, ukDate } from "@/components/app/AppShell";
import { submitRequest } from "../actions";

export default async function RequestsPage() {
  const { supabase } = await requireUser("/portal/requests");
  const [{ data: projects }, { data: requests }] = await Promise.all([
    supabase.from("projects").select("id, name").order("created_at", { ascending: false }),
    supabase.from("requests").select("*").order("created_at", { ascending: false }),
  ]);
  return (
    <>
      <PageTitle title="Requirements & changes" intro="Send us your website requirements, content and change requests." />
      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel title="New request">
          <ActionForm action={submitRequest}>
            <fieldset>
              <legend className="field-label">Type of request</legend>
              <div className="flex gap-4 text-sm">
                <label className="flex items-center gap-2"><input type="radio" name="kind" value="requirement" defaultChecked className="accent-electric-500" /> Website requirement</label>
                <label className="flex items-center gap-2"><input type="radio" name="kind" value="change" className="accent-electric-500" /> Change request</label>
              </div>
            </fieldset>
            {projects && projects.length > 0 && (
              <div>
                <label htmlFor="projectId" className="field-label">Project</label>
                <select id="projectId" name="projectId" className="field">
                  {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
            )}
            <div><label htmlFor="title" className="field-label">Title</label><input id="title" name="title" required maxLength={160} className="field" /></div>
            <div><label htmlFor="details" className="field-label">Details</label><textarea id="details" name="details" required rows={6} maxLength={5000} className="field" placeholder="Describe what you need — pages, text, images, links or the change you’d like." /></div>
            <div><SubmitButton pendingText="Sending…">Submit request</SubmitButton></div>
          </ActionForm>
        </Panel>
        <Panel title="Your requests">
          {requests && requests.length > 0 ? (
            <ul className="divide-y divide-line">
              {requests.map((r) => (
                <li key={r.id} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{r.title}</p>
                    <Badge value={r.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate">{r.kind === "change" ? "Change request" : "Requirement"} · {ukDate(r.created_at)}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate">{r.details}</p>
                </li>
              ))}
            </ul>
          ) : <Empty>No requests yet.</Empty>}
        </Panel>
      </div>
    </>
  );
}
