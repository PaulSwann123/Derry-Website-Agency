import { randomBytes } from "node:crypto";
import { quoteSchema, fieldErrors } from "@/lib/validation";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { json, sameOrigin } from "@/lib/api";
import { getDevPackage } from "@/content/pricing";
import { getHostingPlan } from "@/content/hosting";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json(403, { message: "Invalid request origin." });
  if (!rateLimit(`quote:${clientIp(request.headers)}`, 5)) {
    return json(429, { message: "Too many requests. Please wait a few minutes and try again." });
  }
  const body = await request.json().catch(() => null);
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) return json(422, { message: "Please correct the highlighted fields.", errors: fieldErrors(parsed.error) });
  const q = parsed.data;
  if (q.company_website) return json(200, { reference: "" }); // honeypot: silently drop bots

  if (!isServiceRoleConfigured()) {
    return json(503, {
      message:
        "Online quotation requests are not yet available because the website’s database has not been configured. Please use another contact method for now.",
    });
  }

  // Estimates are computed server-side from published pricing — never trusted from the browser.
  const pkg = getDevPackage(q.devPackage);
  const hosting = getHostingPlan(q.hostingPackage);
  const reference = `DWA-${new Date().getFullYear()}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const url = q.existingUrl && !/^https?:\/\//i.test(q.existingUrl) ? `https://${q.existingUrl}` : q.existingUrl;

  const supabase = createAdminClient();
  const { error } = await supabase.from("quote_requests").insert({
    reference,
    full_name: q.fullName,
    business_name: q.businessName,
    email: q.email.toLowerCase(),
    phone: q.phone,
    industry: q.industry,
    existing_url: url || null,
    website_type: q.websiteType,
    dev_package: q.devPackage,
    budget: q.budget,
    pages: q.pages,
    features: q.features,
    hosting_package: q.hostingPackage,
    launch_date: q.launchDate || null,
    additional_info: q.additionalInfo || null,
    est_one_time_gbp: pkg?.fromPrice ?? null,
    est_monthly_gbp: hosting?.monthlyPrice ?? null,
    privacy_ack_at: new Date().toISOString(),
  });
  if (error) {
    console.error("quote insert failed", error.message);
    return json(500, { message: "Sorry, something went wrong saving your request. Please try again." });
  }
  return json(201, { reference });
}
