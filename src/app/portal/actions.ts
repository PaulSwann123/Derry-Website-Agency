"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { accountSchema, changeRequestSchema, ticketSchema } from "@/lib/validation";
import type { ActionResult } from "@/components/app/ActionForm";

/** All portal writes run as the signed-in user, so RLS policies enforce ownership. */

export async function submitRequest(_: ActionResult, formData: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireUser("/portal/requests");
  const parsed = changeRequestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { error } = await supabase.from("requests").insert({
    client_id: user.id,
    project_id: parsed.data.projectId || null,
    kind: parsed.data.kind,
    title: parsed.data.title,
    details: parsed.data.details,
  });
  if (error) return { error: "Your request could not be saved. Please try again." };
  revalidatePath("/portal/requests");
  return { ok: true, message: "Thanks — your request has been sent to the team." };
}

export async function createTicket(_: ActionResult, formData: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireUser("/portal/support");
  const parsed = ticketSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { data: ticket, error } = await supabase
    .from("tickets")
    .insert({ client_id: user.id, subject: parsed.data.subject, category: parsed.data.category, priority: parsed.data.priority })
    .select("id")
    .single();
  if (error || !ticket) return { error: "Your ticket could not be created. Please try again." };
  await supabase.from("ticket_messages").insert({ ticket_id: ticket.id, author_id: user.id, is_staff: false, body: parsed.data.message });
  revalidatePath("/portal/support");
  redirect(`/portal/support/${ticket.id}`);
}

export async function replyToTicket(_: ActionResult, formData: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireUser("/portal/support");
  const ticketId = String(formData.get("ticketId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 2 || body.length > 5000) return { error: "Please enter a message (up to 5,000 characters)." };
  const { error } = await supabase.from("ticket_messages").insert({ ticket_id: ticketId, author_id: user.id, is_staff: false, body });
  if (error) return { error: "Your reply could not be sent." };
  revalidatePath(`/portal/support/${ticketId}`);
  return { ok: true, message: "Reply sent." };
}

export async function updateAccount(_: ActionResult, formData: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireUser("/portal/account");
  const parsed = accountSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.full_name, business_name: parsed.data.business_name || null, phone: parsed.data.phone || null })
    .eq("id", user.id);
  if (error) return { error: "Your details could not be updated." };
  revalidatePath("/portal/account");
  return { ok: false, message: "Your details have been updated." };
}
