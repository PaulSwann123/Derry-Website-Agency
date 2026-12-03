import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, Empty, PageTitle, Panel, ukDate } from "@/components/app/AppShell";
import { createTicket } from "../actions";

export default async function SupportPage() {
  const { supabase } = await requireUser("/portal/support");
  const { data: tickets } = await supabase.from("tickets").select("*").order("updated_at", { ascending: false });
  return (
    <>
      <PageTitle title="Technical support" intro="Raise a support ticket and track our replies." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="New support ticket">
          <ActionForm action={createTicket}>
            <div><label htmlFor="subject" className="field-label">Subject</label><input id="subject" name="subject" required maxLength={160} className="field" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="category" className="field-label">Category</label>
                <select id="category" name="category" className="field"><option value="technical">Technical</option><option value="hosting">Hosting</option><option value="billing">Billing</option><option value="general">General</option></select></div>
              <div><label htmlFor="priority" className="field-label">Priority</label>
                <select id="priority" name="priority" defaultValue="normal" className="field"><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent — website down</option></select></div>
            </div>
            <div><label htmlFor="message" className="field-label">Describe the issue</label><textarea id="message" name="message" required rows={6} maxLength={5000} className="field" /></div>
            <div><SubmitButton pendingText="Submitting…">Submit ticket</SubmitButton></div>
          </ActionForm>
        </Panel>
        <Panel title="Your tickets">
          {tickets && tickets.length > 0 ? (
            <ul className="divide-y divide-line">
              {tickets.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <Link href={`/portal/support/${t.id}`} className="font-medium hover:text-electric-600">{t.subject}</Link>
                    <p className="text-xs capitalize text-slate">{t.category} · {t.priority} · updated {ukDate(t.updated_at)}</p>
                  </div>
                  <Badge value={t.status} />
                </li>
              ))}
            </ul>
          ) : <Empty>No support tickets.</Empty>}
        </Panel>
      </div>
    </>
  );
}
