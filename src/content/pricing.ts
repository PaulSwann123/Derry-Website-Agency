/**
 * Website development packages — ONE-TIME payments.
 * Edit prices and features here; every page, the quote estimator and
 * structured data read from this file.
 */
export type DevPackageId = "starter" | "business" | "professional" | "ecommerce" | "custom";

export interface DevPackage {
  id: DevPackageId;
  name: string;
  /** Price in whole pounds. null = bespoke quote. */
  fromPrice: number | null;
  /** Max pages included. null = not page-based. */
  maxPages: number | null;
  summary: string;
  features: string[];
  highlight?: boolean;
}

export const devPackages: DevPackage[] = [
  {
    id: "starter",
    name: "Starter",
    fromPrice: 600,
    maxPages: 3,
    summary: "A sharp, professional presence for new and small businesses.",
    features: [
      "Up to 3 pages",
      "Custom website design",
      "Mobile-responsive layout",
      "Contact form",
      "Basic SEO",
      "One round of revisions",
    ],
  },
  {
    id: "business",
    name: "Business",
    fromPrice: 1000,
    maxPages: 7,
    summary: "Room to explain your services and turn visitors into enquiries.",
    highlight: true,
    features: [
      "Up to 7 pages",
      "Custom website design",
      "Mobile-responsive layout",
      "Contact and enquiry forms",
      "On-page SEO",
      "Social media integration",
      "Two rounds of revisions",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    fromPrice: 1500,
    maxPages: 12,
    summary: "A larger, content-rich website built to compete in search.",
    features: [
      "Up to 12 pages",
      "Advanced custom website design",
      "Enhanced on-page SEO",
      "Advanced enquiry forms",
      "Blog functionality where required",
      "Analytics integration",
      "Three rounds of revisions",
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    fromPrice: 2000,
    maxPages: null,
    summary: "A complete online shop, ready to take secure payments.",
    features: [
      "Professional online shop",
      "Product catalogue",
      "Shopping basket",
      "Secure payment integration",
      "Order management",
      "Mobile-responsive storefront",
      "Custom pricing depending on requirements",
    ],
  },
  {
    id: "custom",
    name: "Custom Development",
    fromPrice: null,
    maxPages: null,
    summary: "Bespoke web applications and functionality for specific needs.",
    features: [
      "Custom web applications",
      "Advanced website functionality",
      "Database integration",
      "Customer accounts",
      "Custom business solutions",
      "Bespoke integrations",
    ],
  },
];

export const pricingNotes = {
  oneTime:
    "Website development is a one-time payment. You own your finished website.",
  hostingSeparate:
    "Hosting and website management are a separate, optional monthly subscription.",
  estimate:
    "Prices are starting prices in GBP (£). Your final price is confirmed in a written quotation based on your requirements.",
};

export function formatGBP(value: number, opts: { pence?: boolean } = {}) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: opts.pence ? 2 : 0,
    maximumFractionDigits: opts.pence ? 2 : 0,
  }).format(value);
}

export function getDevPackage(id: string | null | undefined) {
  return devPackages.find((p) => p.id === id);
}
