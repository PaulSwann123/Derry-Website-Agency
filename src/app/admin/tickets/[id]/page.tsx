import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, PageTitle, Panel } from "@/components/app/AppShell";
import { staffReply } from "../../actions";

export default async function AdminTicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: t } = await supabase.from("tickets").select("*, profiles(id, full_name, business_name, email), ticket_messages(*)").eq("id", id).maybeSingle();
  if (!t) notFound();
  const c = Array.isArray(t.profiles) ? t.profiles[0] : t.profiles;
  const messages = [...(t.ticket_messages ?? [])].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/tickets" className="text-electric-600 hover:underline">← Tickets</Link></p>
      <PageTitle title={t.subject} intro={`${c?.business_name || c?.full_name || ""} · ${t.category} · ${t.priority} priority`} actions={<Badge value={t.status} />} />
      <Panel>
        <ol className="space-y-4">
          {messages.map((m) => (
            <li key={m.id} className={`rounded-lg p-4 text-sm ${m.is_staff ? "bg-electric-50" : "bg-paper"}`}>
              <p className="text-xs font-medium text-slate">{m.is_staff ? "Staff" : "Client"} · {new Date(m.created_at).toLocaleString("en-GB")}</p>
              <p className="mt-1.5 whitespace-pre-line">{m.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 border-t border-line pt-6">
          <ActionForm action={staffReply}>
            <input type="hidden" name="ticket_id" value={t.id} />
            <div><label htmlFor="body" className="field-label">Reply to client <span className="font-normal text-slate">(optional)</span></label><textarea id="body" name="body" rows={4} className="field" /></div>
            <div className="flex flex-wrap items-end gap-3">
              <div><label htmlFor="status" className="field-label">Status</label>
                <select id="status" name="status" defaultValue={t.status === "open" ? "in_progress" : t.status} className="field">
                  <option value="open">Open</option><option value="in_progress">In progress</option><option value="awaiting_client">Awaiting client</option><option value="resolved">Resolved</option><option value="closed">Closed</option>
                </select></div>
              <SubmitButton>Send / update</SubmitButton>
            </div>
          </ActionForm>
        </div>
      </Panel>
    </>
  );
}
