export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
}

export const services: Service[] = [
  {
    slug: "website-design",
    title: "Professional website design",
    short: "Considered, on-brand design that makes a strong first impression.",
    description:
      "Every website starts with a design built around your business, your customers and what you need them to do. No recycled templates — layouts, typography and colour chosen to suit your brand.",
    points: ["Bespoke layouts", "Brand-led typography and colour", "Clear calls to action"],
  },
  {
    slug: "website-development",
    title: "Website development",
    short: "Fast, standards-based builds that are easy to look after.",
    description:
      "We turn approved designs into fast, accessible, standards-compliant websites using modern, well-supported technologies.",
    points: ["Modern, maintainable code", "Accessibility in mind", "Performance-focused builds"],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce development",
    short: "Online shops with secure payments and simple order management.",
    description:
      "Sell online with a professional storefront, product catalogue, shopping basket and secure payment integration, with order management you can run day to day.",
    points: ["Product catalogue and basket", "Secure payment integration", "Order management"],
  },
  {
    slug: "website-redesign",
    title: "Website redesign",
    short: "Modernise an outdated website without losing what already works.",
    description:
      "If your current site looks dated, loads slowly or doesn't work well on phones, we'll rebuild it — keeping useful content and search visibility in mind.",
    points: ["Content review", "Redirect planning", "Modern responsive rebuild"],
  },
  {
    slug: "landing-pages",
    title: "Landing page development",
    short: "Focused single pages for campaigns, launches and adverts.",
    description:
      "Single-purpose pages designed to convert visitors from an advert, campaign or launch into enquiries or sales.",
    points: ["Conversion-focused layout", "Fast loading", "Enquiry or sign-up forms"],
  },
  {
    slug: "seo",
    title: "Search engine optimisation",
    short: "Solid technical and on-page SEO foundations, built in.",
    description:
      "Structured, crawlable websites with sensible metadata, headings, page speed and local search signals — the foundations that help customers find you.",
    points: ["Technical SEO", "On-page optimisation", "Local search foundations"],
  },
  {
    slug: "responsive-design",
    title: "Mobile-responsive design",
    short: "Websites that work properly on every phone, tablet and desktop.",
    description:
      "Every website we build adapts to the screen it's viewed on, so customers get a good experience whether they're on a phone or a desktop.",
    points: ["Phone, tablet and desktop", "Touch-friendly navigation", "Readable at every size"],
  },
  {
    slug: "custom-development",
    title: "Custom website development",
    short: "Bespoke functionality, web applications and integrations.",
    description:
      "When off-the-shelf won't do, we build custom functionality: customer accounts, booking flows, database-driven features and integrations with the tools you already use.",
    points: ["Web applications", "Database integration", "Third-party integrations"],
  },
  {
    slug: "website-hosting",
    title: "Website hosting",
    short: "Secure hosting with SSL, backups and monitoring included.",
    description:
      "Optional monthly hosting with SSL certificates, automatic backups and security monitoring — and someone local to talk to when you need help.",
    points: ["SSL certificate", "Automatic backups", "Security monitoring"],
  },
  {
    slug: "website-maintenance",
    title: "Website maintenance",
    short: "Updates, health checks and content changes handled for you.",
    description:
      "Keep your site secure and current with software updates, health checks and — on Premium — time each month for content changes.",
    points: ["Software updates", "Health checks", "Content changes on Premium"],
  },
  {
    slug: "domain-registration",
    title: "Domain registration assistance",
    short: "Help choosing, registering and connecting your domain name.",
    description:
      "We'll help you choose and register a suitable domain and connect it to your website and email. Domain registration and renewal fees are charged separately.",
    points: ["Domain advice", "Registration support", "DNS configuration"],
  },
];
