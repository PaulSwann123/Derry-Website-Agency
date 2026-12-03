import { contactSchema, fieldErrors } from "@/lib/validation";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { json, sameOrigin } from "@/lib/api";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json(403, { message: "Invalid request origin." });
  if (!rateLimit(`contact:${clientIp(request.headers)}`, 5)) {
    return json(429, { message: "Too many messages. Please wait a few minutes and try again." });
  }
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json(422, { message: "Please correct the highlighted fields.", errors: fieldErrors(parsed.error) });
  const c = parsed.data;
  if (c.company_website) return json(200, { ok: true }); // honeypot

  if (!isServiceRoleConfigured()) {
    return json(503, {
      message: "The contact form is not yet available because the website’s database has not been configured.",
    });
  }
  const { error } = await createAdminClient().from("enquiries").insert({
    name: c.name,
    email: c.email.toLowerCase(),
    phone: c.phone || null,
    subject: c.subject,
    message: c.message,
    privacy_ack_at: new Date().toISOString(),
  });
  if (error) {
    console.error("enquiry insert failed", error.message);
    return json(500, { message: "Sorry, something went wrong sending your message. Please try again." });
  }
  return json(201, { ok: true });
}
