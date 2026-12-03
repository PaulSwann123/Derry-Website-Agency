import { z } from "zod";

/** Shared validation — used in the browser for feedback and on the server as the source of truth. */

export const websiteTypes = [
  "New business website",
  "Website redesign",
  "E-commerce / online shop",
  "Landing page",
  "Custom web application",
  "Not sure yet",
] as const;

export const budgets = [
  "Under £1,000",
  "£1,000 – £1,500",
  "£1,500 – £2,000",
  "£2,000 – £3,500",
  "£3,500+",
  "Not sure yet",
] as const;

export const pageRanges = ["1–3", "4–7", "8–12", "13+", "Not sure"] as const;

export const featureOptions = [
  "Contact / enquiry forms",
  "Online booking",
  "Online shop",
  "Blog / news",
  "Photo gallery",
  "Social media integration",
  "Customer accounts",
  "Newsletter sign-up",
  "Analytics",
  "Multilingual content",
  "Third-party integrations",
  "Copywriting help",
] as const;

export const devPackageOptions = ["starter", "business", "professional", "ecommerce", "custom", "unsure"] as const;
export const hostingOptions = ["basic", "business", "premium", "none", "unsure"] as const;

const phoneRegex = /^[+()\d\s-]{7,20}$/;
const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i.test(v), "Enter a valid web address")
  .optional()
  .default("");

export const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  businessName: z.string().trim().min(1, "Enter your business name").max(160),
  email: z.email("Enter a valid email address").max(200),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid telephone number"),
  industry: z.string().trim().min(2, "Tell us your industry").max(120),
  existingUrl: optionalUrl,
  websiteType: z.enum(websiteTypes, { error: "Choose a website type" }),
  devPackage: z.enum(devPackageOptions, { error: "Choose a package" }),
  budget: z.enum(budgets, { error: "Choose a budget range" }),
  pages: z.enum(pageRanges, { error: "Choose the number of pages" }),
  features: z.array(z.enum(featureOptions)).max(featureOptions.length).default([]),
  hostingPackage: z.enum(hostingOptions, { error: "Choose a hosting option" }),
  launchDate: z
    .string()
    .trim()
    .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Enter a valid date")
    .optional()
    .default(""),
  additionalInfo: z.string().trim().max(3000, "Please keep this under 3,000 characters").optional().default(""),
  privacy: z.literal(true, { error: "You must acknowledge the privacy policy" }),
  company_website: z.string().max(0).optional().default(""), // honeypot
});
export type QuoteInput = z.input<typeof quoteSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.email("Enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phoneRegex.test(v), "Enter a valid telephone number")
    .optional()
    .default(""),
  subject: z.string().trim().min(2, "Enter a subject").max(160),
  message: z.string().trim().min(10, "Please add a little more detail").max(3000),
  privacy: z.literal(true, { error: "You must acknowledge the privacy policy" }),
  company_website: z.string().max(0).optional().default(""),
});

export const ticketSchema = z.object({
  subject: z.string().trim().min(3, "Enter a subject").max(160),
  category: z.enum(["technical", "billing", "hosting", "general"]),
  priority: z.enum(["low", "normal", "high", "urgent"]),
  message: z.string().trim().min(10, "Please describe the issue").max(5000),
});

export const changeRequestSchema = z.object({
  projectId: z.uuid().optional().or(z.literal("")),
  kind: z.enum(["requirement", "change"]),
  title: z.string().trim().min(3, "Enter a title").max(160),
  details: z.string().trim().min(10, "Please add more detail").max(5000),
});

export const accountSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  business_name: z.string().trim().max(160).optional().default(""),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phoneRegex.test(v), "Enter a valid telephone number")
    .optional()
    .default(""),
});

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
