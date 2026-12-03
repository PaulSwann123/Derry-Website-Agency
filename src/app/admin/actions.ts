"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import type { ActionResult } from "@/components/app/ActionForm";

/**
 * Every admin action re-checks the admin role server-side (requireAdmin)
 * and runs as the signed-in admin, so database RLS (is_admin()) applies too.
 */

const uuid = z.uuid();
const optText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));
const optUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .refine((v) => !v || /^https?:\/\//i.test(v), "URLs must start with http:// or https://")
  .transform((v) => (v ? v : null));
const optDate = z
  .string()
  .optional()
  .refine((v) => !v || !Number.isNaN(Date.parse(v)), "Invalid date")
  .transform((v) => (v ? v : null));

function form(fd: FormData) {
  return Object.fromEntries(fd);
}

// ── Enquiries & quotes ────────────────────────────────────────────
export async function updateEnquiryStatus(fd: FormData) {
  const { supabase } = await requireAdmin();
  const p = z.object({ id: uuid, status: z.enum(["new", "in_progress", "closed"]) }).parse(form(fd));
  await supabase.from("enquiries").update({ status: p.status }).eq("id", p.id);
  revalidatePath("/admin/enquiries");
}

export async function updateQuote(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({
      id: uuid,
      status: z.enum(["new", "contacted", "quoted", "accepted", "declined"]),
      quoted_amount_gbp: z
        .string()
        .optional()
        .transform((v) => (v ? Number(v) : null))
        .refine((v) => v === null || (Number.isFinite(v) && v >= 0), "Invalid amount"),
      admin_notes: optText(5000),
    })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { id, ...rest } = parsed.data;
  const { error } = await supabase.from("quote_requests").update(rest).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/quotes");
  return { message: "Quote updated." };
}

// ── Customers ─────────────────────────────────────────────────────
export async function updateCustomer(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({ id: uuid, full_name: optText(120), business_name: optText(160), phone: optText(30) })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { id, ...rest } = parsed.data;
  const { error } = await supabase.from("profiles").update(rest).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath(`/admin/customers/${id}`);
  return { message: "Customer updated." };
}

// ── Projects ──────────────────────────────────────────────────────
const projectStatus = z.enum(["consultation", "requirements", "design", "development", "review", "launched", "on_hold"]);

export async function createProject(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({
      client_id: uuid,
      name: z.string().trim().min(2, "Enter a project name").max(160),
      package: optText(60),
      start_date: optDate,
      target_launch_date: optDate,
      total_price_gbp: z.string().optional().transform((v) => (v ? Number(v) : null)),
    })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { data, error } = await supabase.from("projects").insert(parsed.data).select("id").single();
  if (error || !data) return { error: error?.message ?? "Could not create project" };
  redirect(`/admin/projects/${data.id}`);
}

export async function updateProject(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({
      id: uuid,
      name: z.string().trim().min(2).max(160),
      status: projectStatus,
      progress: z.coerce.number().int().min(0).max(100),
      start_date: optDate,
      target_launch_date: optDate,
      preview_url: optUrl,
      live_url: optUrl,
      client_notes: optText(5000),
      total_price_gbp: z.string().optional().transform((v) => (v ? Number(v) : null)),
    })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { id, ...rest } = parsed.data;
  const { error } = await supabase.from("projects").update(rest).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath(`/admin/projects/${id}`);
  return { message: "Project saved." };
}

export async function postProjectUpdate(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireAdmin();
  const parsed = z.object({ project_id: uuid, message: z.string().trim().min(2).max(5000) }).safeParse(form(fd));
  if (!parsed.success) return { error: "Enter an update message." };
  const { error } = await supabase.from("project_updates").insert({ ...parsed.data, created_by: user.id });
  if (error) return { error: error.message };
  revalidatePath(`/admin/projects/${parsed.data.project_id}`);
  return { ok: true, message: "Update posted — the client can see it in their portal." };
}

export async function updateRequestStatus(fd: FormData) {
  const { supabase } = await requireAdmin();
  const p = z.object({ id: uuid, status: z.enum(["open", "in_progress", "done", "declined"]), project_id: z.string() }).parse(form(fd));
  await supabase.from("requests").update({ status: p.status }).eq("id", p.id);
  revalidatePath(`/admin/projects/${p.project_id}`);
}

// ── Invoices (one-time payments & deposits) ───────────────────────
export async function createInvoice(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({
      client_id: uuid,
      project_id: z.string().optional().transform((v) => (v ? v : null)),
      kind: z.enum(["deposit", "balance", "one_time"]),
      description: z.string().trim().min(3, "Enter a description").max(200),
      amount_gbp: z.coerce.number().positive("Enter an amount").max(100000),
      due_date: optDate,
    })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { amount_gbp, ...rest } = parsed.data;
  const { error } = await supabase.from("invoices").insert({ ...rest, amount_pence: Math.round(amount_gbp * 100), status: "open" });
  if (error) return { error: error.message };
  revalidatePath(`/admin/customers/${rest.client_id}`);
  revalidatePath("/admin/invoices");
  return { ok: true, message: "Invoice created. The client can now pay it securely from their portal." };
}

export async function voidInvoice(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(fd.get("id"));
  // Only unpaid, locally-created invoices can be voided here; Stripe invoices are managed in Stripe.
  await supabase.from("invoices").update({ status: "void" }).eq("id", id).eq("status", "open").is("stripe_invoice_id", null);
  revalidatePath("/admin/invoices");
}

// ── Tickets ───────────────────────────────────────────────────────
export async function staffReply(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireAdmin();
  const parsed = z
    .object({ ticket_id: uuid, body: z.string().trim().max(5000).optional(), status: z.enum(["open", "in_progress", "awaiting_client", "resolved", "closed"]) })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (parsed.data.body) {
    const { error } = await supabase.from("ticket_messages").insert({ ticket_id: parsed.data.ticket_id, author_id: user.id, is_staff: true, body: parsed.data.body });
    if (error) return { error: error.message };
  }
  await supabase.from("tickets").update({ status: parsed.data.status }).eq("id", parsed.data.ticket_id);
  revalidatePath(`/admin/tickets/${parsed.data.ticket_id}`);
  return { ok: true, message: "Ticket updated." };
}

// ── Portfolio ─────────────────────────────────────────────────────
const portfolioSchema = z.object({
  title: z.string().trim().min(2).max(160),
  industry: optText(120),
  summary: optText(600),
  url: optUrl,
  image_url: optUrl,
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  published: z.string().optional().transform((v) => v === "on"),
});

export async function savePortfolioItem(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const raw = form(fd);
  const parsed = portfolioSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const id = typeof raw.id === "string" && raw.id ? uuid.parse(raw.id) : null;
  const { error } = id
    ? await supabase.from("portfolio_items").update(parsed.data).eq("id", id)
    : await supabase.from("portfolio_items").insert(parsed.data);
  if (error) return { error: error.message };
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
  return { ok: !id, message: id ? "Saved." : "Portfolio item added." };
}

export async function deletePortfolioItem(fd: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("portfolio_items").delete().eq("id", uuid.parse(fd.get("id")));
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
}

// ── Content ───────────────────────────────────────────────────────
export async function saveContentBlock(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = z
    .object({
      key: z.string().regex(/^[a-z0-9_]{2,60}$/),
      title: optText(160),
      body: z.string().max(10000),
      published: z.string().optional().transform((v) => v === "on"),
    })
    .safeParse(form(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { error } = await supabase.from("content_blocks").upsert(parsed.data, { onConflict: "key" });
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { message: "Content saved." };
}
