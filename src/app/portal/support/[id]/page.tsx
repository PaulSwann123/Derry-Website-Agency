import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, PageTitle, Panel } from "@/components/app/AppShell";
import { replyToTicket } from "../../actions";

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireUser("/portal/support");
  const { data: ticket } = await supabase.from("tickets").select("*, ticket_messages(*)").eq("id", id).maybeSingle();
  if (!ticket) notFound();
  const messages = [...(ticket.ticket_messages ?? [])].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return (
    <>
      <p className="mb-3 text-sm"><Link href="/portal/support" className="text-electric-600 hover:underline">← All tickets</Link></p>
      <PageTitle title={ticket.subject} actions={<Badge value={ticket.status} />} />
      <Panel>
        <ol className="space-y-4">
          {messages.map((m) => (
            <li key={m.id} className={`rounded-lg p-4 text-sm ${m.is_staff ? "bg-electric-50" : "bg-paper"}`}>
              <p className="text-xs font-medium text-slate">{m.is_staff ? "Derry Website Agency" : "You"} · {new Date(m.created_at).toLocaleString("en-GB")}</p>
              <p className="mt-1.5 whitespace-pre-line">{m.body}</p>
            </li>
          ))}
        </ol>
        {ticket.status !== "closed" && (
          <div className="mt-6 border-t border-line pt-6">
            <ActionForm action={replyToTicket}>
              <input type="hidden" name="ticketId" value={ticket.id} />
              <label htmlFor="body" className="field-label">Reply</label>
              <textarea id="body" name="body" rows={4} required maxLength={5000} className="field" />
              <div><SubmitButton pendingText="Sending…">Send reply</SubmitButton></div>
            </ActionForm>
          </div>
        )}
      </Panel>
    </>
  );
}
