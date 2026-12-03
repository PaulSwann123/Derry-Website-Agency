/**
 * Monthly hosting & management subscriptions.
 * Stripe Price IDs are read on the server from environment variables
 * (see src/lib/stripe.ts). Edit display prices and features here — keep
 * them in step with the Prices you create in Stripe.
 */
export type HostingPlanId = "basic" | "business" | "premium";

export interface HostingPlan {
  id: HostingPlanId;
  name: string;
  monthlyPrice: number;
  summary: string;
  features: string[];
  inherits?: string;
  popular?: boolean;
}

export const hostingPlans: HostingPlan[] = [
  {
    id: "basic",
    name: "Basic Hosting",
    monthlyPrice: 19.99,
    summary: "Secure, backed-up hosting for a straightforward website.",
    features: [
      "Website hosting",
      "SSL certificate",
      "Automatic backups",
      "Security monitoring",
      "Technical hosting support",
      "Monthly rolling subscription",
    ],
  },
  {
    id: "business",
    name: "Business Hosting",
    monthlyPrice: 39.99,
    summary: "Hosting plus ongoing maintenance, so your site stays healthy.",
    popular: true,
    inherits: "Everything in Basic Hosting",
    features: [
      "Website maintenance",
      "Applicable software updates",
      "Website performance monitoring",
      "Priority technical support",
      "Monthly website health checks",
    ],
  },
  {
    id: "premium",
    name: "Premium Hosting",
    monthlyPrice: 79.99,
    summary: "A fully managed website, with time each month for changes.",
    inherits: "Everything in Business Hosting",
    features: [
      "Fully managed website",
      "Up to 60 minutes of minor content changes per month",
      "Performance optimisation",
      "Enhanced technical support",
      "Priority issue resolution",
      "Monthly website performance report",
    ],
  },
];

export const hostingNotes = [
  "Domain registration and renewal are charged separately.",
  "Advanced web applications and high-resource websites may require a bespoke hosting quotation.",
  "All hosting plans are monthly rolling subscriptions billed automatically. Cancel or change plan from your client portal.",
];

/** Comparison table rows: [feature, basic, business, premium] — true/false or text. */
export const hostingComparison: { feature: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { feature: "Website hosting", values: [true, true, true] },
  { feature: "SSL certificate", values: [true, true, true] },
  { feature: "Automatic backups", values: [true, true, true] },
  { feature: "Security monitoring", values: [true, true, true] },
  { feature: "Technical hosting support", values: ["Standard", "Priority", "Enhanced"] },
  { feature: "Monthly rolling subscription", values: [true, true, true] },
  { feature: "Website maintenance", values: [false, true, true] },
  { feature: "Applicable software updates", values: [false, true, true] },
  { feature: "Website performance monitoring", values: [false, true, true] },
  { feature: "Monthly website health checks", values: [false, true, true] },
  { feature: "Fully managed website", values: [false, false, true] },
  { feature: "Minor content changes", values: [false, false, "Up to 60 min / month"] },
  { feature: "Performance optimisation", values: [false, false, true] },
  { feature: "Priority issue resolution", values: [false, false, true] },
  { feature: "Monthly website performance report", values: [false, false, true] },
];

export function getHostingPlan(id: string | null | undefined) {
  return hostingPlans.find((p) => p.id === id);
}
