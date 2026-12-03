/**
 * Global site configuration.
 * Contact and legal details come from environment variables so that
 * nothing is invented. Anything left blank is simply not displayed.
 */
const env = (v: string | undefined) => (v && v.trim().length > 0 ? v.trim() : undefined);

export const site = {
  name: "Derry Website Agency",
  shortName: "Derry/",
  tagline: "Building Better Websites for Better Businesses.",
  description:
    "Derry Website Agency designs, builds and hosts professional websites for small and medium-sized businesses, entrepreneurs and startups in Derry/Londonderry, across Northern Ireland, the UK and the Republic of Ireland.",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_GB",
  location: {
    locality: "Derry/Londonderry",
    region: "Northern Ireland",
    country: "United Kingdom",
    countryCode: "GB",
  },
  areaServed: ["Derry/Londonderry", "Northern Ireland", "United Kingdom", "Republic of Ireland"],
  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    address: env(process.env.NEXT_PUBLIC_BUSINESS_ADDRESS),
  },
  legal: {
    entityName: env(process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME) ?? "Derry Website Agency",
    companyNumber: env(process.env.NEXT_PUBLIC_COMPANY_NUMBER),
    icoRegistration: env(process.env.NEXT_PUBLIC_ICO_REGISTRATION),
    vatNumber: env(process.env.NEXT_PUBLIC_VAT_NUMBER),
  },
  // Date shown at the top of the legal pages — update when you revise them.
  legalLastUpdated: "3 December 2026",
} as const;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/website-pricing", label: "Pricing" },
  { href: "/website-hosting", label: "Hosting" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  Company: [
    { href: "/about", label: "About us" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ],
  Services: [
    { href: "/services", label: "All services" },
    { href: "/website-pricing", label: "Website pricing" },
    { href: "/website-hosting", label: "Website hosting" },
    { href: "/request-a-quote", label: "Request a quote" },
  ],
  Clients: [
    { href: "/client-portal", label: "Client portal" },
    { href: "/login", label: "Sign in" },
  ],
  Legal: [
    { href: "/privacy-policy", label: "Privacy policy" },
    { href: "/terms-and-conditions", label: "Terms and conditions" },
    { href: "/cookie-policy", label: "Cookie policy" },
  ],
} as const;
