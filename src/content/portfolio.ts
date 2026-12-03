/**
 * CONCEPT / DEMONSTRATION projects.
 * These are fictional businesses designed to show our approach for
 * different industries. They are NOT completed client projects and are
 * always labelled as concepts on the site.
 */
export interface DemoSite {
  slug: string;
  industry: string;
  name: string;
  logoStyle: "serif" | "sans" | "mono";
  palette: { bg: string; surface: string; text: string; muted: string; accent: string; accentText: string };
  nav: string[];
  eyebrow: string;
  headline: string;
  sub: string;
  cta: string;
  secondaryCta: string;
  highlights: { title: string; body: string }[];
  listTitle: string;
  list: { name: string; detail: string }[];
  brief: string;
  approach: string[];
  features: string[];
  suggestedPackage: string;
}

export const demoSites: DemoSite[] = [
  {
    slug: "restaurant",
    industry: "Restaurant",
    name: "Ember & Oak",
    logoStyle: "serif",
    palette: { bg: "#1c1512", surface: "#2a201b", text: "#f6eee6", muted: "#c9b8a8", accent: "#e0a15e", accentText: "#1c1512" },
    nav: ["Menu", "Book", "Private dining", "Visit"],
    eyebrow: "Wood-fired kitchen",
    headline: "Seasonal plates, cooked over open flame.",
    sub: "Book a table online in under a minute, browse tonight's menu and plan a private event.",
    cta: "Book a table",
    secondaryCta: "View menu",
    highlights: [
      { title: "Online booking", body: "Real-time table requests" },
      { title: "Live menu", body: "Updated by the team daily" },
      { title: "Private dining", body: "Event enquiry form" },
    ],
    listTitle: "Tonight's menu",
    list: [
      { name: "Charred hispi cabbage", detail: "Brown butter, hazelnut" },
      { name: "Fire-roasted hake", detail: "Mussels, samphire" },
      { name: "Aged sirloin", detail: "Bone marrow, chips" },
    ],
    brief: "A concept for an independent restaurant that wants to take more direct bookings and spend less time on the phone.",
    approach: ["Booking call-to-action visible on every screen", "Menu as real text, so it is searchable and accessible", "Warm, photographic layout that reflects the dining room"],
    features: ["Table booking integration", "Editable menu", "Private dining enquiry form", "Opening hours and map"],
    suggestedPackage: "Business",
  },
  {
    slug: "construction",
    industry: "Construction company",
    name: "Granite Line Construction",
    logoStyle: "sans",
    palette: { bg: "#f4f4f1", surface: "#ffffff", text: "#17191c", muted: "#5b616a", accent: "#f2b705", accentText: "#17191c" },
    nav: ["Services", "Projects", "Accreditations", "Contact"],
    eyebrow: "Commercial & residential",
    headline: "Built properly. Delivered on schedule.",
    sub: "Extensions, new builds and commercial fit-outs with clear quotes and a single point of contact.",
    cta: "Request a site visit",
    secondaryCta: "Our services",
    highlights: [
      { title: "New builds", body: "Residential and commercial" },
      { title: "Extensions", body: "Planning to completion" },
      { title: "Fit-outs", body: "Retail and office spaces" },
    ],
    listTitle: "How we work",
    list: [
      { name: "Site visit", detail: "Free assessment" },
      { name: "Fixed quotation", detail: "Itemised and clear" },
      { name: "Build & handover", detail: "Weekly updates" },
    ],
    brief: "A concept for a construction firm that needs to look credible to commercial clients and generate qualified site-visit requests.",
    approach: ["Bold, high-contrast layout that reads well on site", "Service pages structured for local search", "Short, qualifying enquiry form"],
    features: ["Project gallery", "Service area pages", "Site visit request form", "Accreditations section"],
    suggestedPackage: "Professional",
  },
  {
    slug: "salon",
    industry: "Hair and beauty salon",
    name: "Salon Verra",
    logoStyle: "serif",
    palette: { bg: "#f7f1ee", surface: "#ffffff", text: "#2b2024", muted: "#7a6a6f", accent: "#9c4a5f", accentText: "#ffffff" },
    nav: ["Treatments", "Prices", "Team", "Book"],
    eyebrow: "Hair · Brows · Skin",
    headline: "Leave feeling like yourself, only more so.",
    sub: "Browse treatments and prices, meet the team and book your next appointment online.",
    cta: "Book an appointment",
    secondaryCta: "See prices",
    highlights: [
      { title: "Colour", body: "Balayage, gloss, toning" },
      { title: "Cutting", body: "Restyles and maintenance" },
      { title: "Brows & lashes", body: "Shaping, tint, lift" },
    ],
    listTitle: "Price list",
    list: [
      { name: "Cut & finish", detail: "From £—" },
      { name: "Full head colour", detail: "From £—" },
      { name: "Brow shape & tint", detail: "From £—" },
    ],
    brief: "A concept for a salon that wants a calm, premium feel and fewer missed calls by moving bookings online.",
    approach: ["Soft, editorial typography", "Treatment price list that's easy to update", "Booking link pinned on mobile"],
    features: ["Online booking integration", "Treatment price list", "Team profiles", "Gift voucher page"],
    suggestedPackage: "Business",
  },
  {
    slug: "hotel",
    industry: "Hotel",
    name: "The Harbour Rest",
    logoStyle: "serif",
    palette: { bg: "#0f2430", surface: "#16323f", text: "#f2f5f4", muted: "#a9bec4", accent: "#d8c39a", accentText: "#0f2430" },
    nav: ["Rooms", "Dining", "Offers", "Location"],
    eyebrow: "Boutique hotel by the water",
    headline: "Quiet rooms, river views and a proper breakfast.",
    sub: "Check availability, compare rooms and book direct for the best rate.",
    cta: "Check availability",
    secondaryCta: "Explore rooms",
    highlights: [
      { title: "Rooms & suites", body: "Compare and book direct" },
      { title: "Dining", body: "Breakfast and evening menu" },
      { title: "Local guide", body: "Things to do nearby" },
    ],
    listTitle: "Rooms",
    list: [
      { name: "Classic double", detail: "Courtyard view" },
      { name: "River king", detail: "Window seat" },
      { name: "Harbour suite", detail: "Separate lounge" },
    ],
    brief: "A concept for an independent hotel that wants to increase direct bookings and reduce reliance on third-party booking sites.",
    approach: ["Availability search above the fold", "Room comparison built for mobile", "Local area guide content for search"],
    features: ["Booking engine integration", "Room comparison", "Special offers", "Local area guide"],
    suggestedPackage: "Professional",
  },
  {
    slug: "retail",
    industry: "Retail business",
    name: "Linen & Loom",
    logoStyle: "mono",
    palette: { bg: "#fbfaf7", surface: "#ffffff", text: "#1d1d1b", muted: "#6c6a64", accent: "#2f5d50", accentText: "#ffffff" },
    nav: ["Shop", "New in", "Gifts", "Basket (0)"],
    eyebrow: "Homeware & textiles",
    headline: "Thoughtful things for slower homes.",
    sub: "Shop natural linens, throws and ceramics online, with click and collect from the shop.",
    cta: "Shop the collection",
    secondaryCta: "New arrivals",
    highlights: [
      { title: "Secure checkout", body: "Card and wallet payments" },
      { title: "Click & collect", body: "Order online, collect in store" },
      { title: "Gift cards", body: "Digital and printed" },
    ],
    listTitle: "New in",
    list: [
      { name: "Stonewashed throw", detail: "Oat" },
      { name: "Linen napkins, set of 4", detail: "Sage" },
      { name: "Speckled mug", detail: "Handmade" },
    ],
    brief: "A concept for an independent shop moving online, with a simple storefront the owner can manage day to day.",
    approach: ["Product-first layout with generous imagery", "Fast, uncluttered checkout", "Straightforward stock and order management"],
    features: ["Product catalogue", "Shopping basket", "Secure payments", "Order management"],
    suggestedPackage: "E-commerce",
  },
  {
    slug: "professional-services",
    industry: "Professional services company",
    name: "Calder Advisory",
    logoStyle: "sans",
    palette: { bg: "#ffffff", surface: "#f3f5f8", text: "#101828", muted: "#5d6b7e", accent: "#1d3a6e", accentText: "#ffffff" },
    nav: ["Services", "Sectors", "Insights", "Contact"],
    eyebrow: "Accountancy & business advice",
    headline: "Clear numbers. Confident decisions.",
    sub: "Practical accounting, tax and advisory support for owner-managed businesses.",
    cta: "Book a consultation",
    secondaryCta: "Our services",
    highlights: [
      { title: "Accounts & tax", body: "Year-end and returns" },
      { title: "Advisory", body: "Planning and forecasting" },
      { title: "Payroll", body: "Monthly, handled" },
    ],
    listTitle: "Latest insights",
    list: [
      { name: "Planning for year-end", detail: "Article" },
      { name: "Cash flow basics", detail: "Guide" },
      { name: "Choosing a structure", detail: "Article" },
    ],
    brief: "A concept for a professional practice that needs to convey trust and expertise, and publish articles that attract search traffic.",
    approach: ["Restrained, credible design", "Insights blog to build search visibility", "Consultation booking with qualifying questions"],
    features: ["Service and sector pages", "Insights blog", "Consultation booking form", "Analytics integration"],
    suggestedPackage: "Professional",
  },
];

export function getDemoSite(slug: string) {
  return demoSites.find((d) => d.slug === slug);
}
