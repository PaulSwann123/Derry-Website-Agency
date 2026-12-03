export interface Faq {
  q: string;
  a: string;
  category: "Pricing" | "Process" | "Hosting" | "Technical" | "Payments";
}

export const faqs: Faq[] = [
  {
    category: "Pricing",
    q: "How much does a website cost?",
    a: "Our packages start from £600 for a Starter website of up to 3 pages, £1,000 for Business, £1,500 for Professional and £2,000 for E-commerce. Custom development is quoted individually. Your final price is confirmed in a written quotation.",
  },
  {
    category: "Pricing",
    q: "Is website development a one-off payment?",
    a: "Yes. Website development is a one-time payment. Hosting and website management are a separate, optional monthly subscription.",
  },
  {
    category: "Hosting",
    q: "Do I have to host my website with you?",
    a: "No. Hosting is entirely optional. If you choose a plan, it is a monthly rolling subscription you can change or cancel from your client portal.",
  },
  {
    category: "Hosting",
    q: "Is my domain name included?",
    a: "Domain registration and renewal are charged separately. We can help you choose, register and connect a domain.",
  },
  {
    category: "Process",
    q: "How long does it take to build a website?",
    a: "Timescales depend on the size of the website, the features required and how quickly content and feedback are provided. We agree a realistic timeline with you as part of your quotation.",
  },
  {
    category: "Process",
    q: "What do I need to provide?",
    a: "Usually your logo, text about your business and services, and any photos you'd like to use. We'll give you a clear checklist, and you can submit requirements through the client portal.",
  },
  {
    category: "Process",
    q: "Can I request changes during the project?",
    a: "Yes. Each package includes a set number of revision rounds. Additional changes outside the agreed scope are quoted before any work is done.",
  },
  {
    category: "Payments",
    q: "Do you take a deposit?",
    a: "Deposit and payment terms are set out in your quotation. Payments are made securely online through Stripe — we never see or store your card details.",
  },
  {
    category: "Payments",
    q: "How are hosting payments taken?",
    a: "Hosting is billed monthly by automatic recurring card payment through Stripe. You can view invoices, update your card, change plan or cancel from the secure billing portal.",
  },
  {
    category: "Technical",
    q: "Will my website work on mobile phones?",
    a: "Yes. Every website we build is fully responsive and tested across phone, tablet and desktop screen sizes.",
  },
  {
    category: "Technical",
    q: "Will my website be optimised for search engines?",
    a: "Every package includes SEO foundations: page titles, descriptions, headings, structured content and fast loading. Higher packages include more extensive on-page optimisation. No agency can guarantee specific search rankings.",
  },
  {
    category: "Technical",
    q: "Do you work with businesses outside Derry?",
    a: "Yes. We work with businesses across Northern Ireland, the rest of the United Kingdom and the Republic of Ireland, with meetings by video call where that's easier.",
  },
];
