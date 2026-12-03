import type { Metadata } from "next";
import { PageHero, SectionHeader } from "@/components/Section";
import { HostingCards, HostingComparison, HostingNotes } from "@/components/HostingCards";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { hostingPlans } from "@/content/hosting";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website Hosting Derry — Managed Website Hosting Northern Ireland",
  description:
    "Managed website hosting from Derry: Basic £19.99/month, Business £39.99/month and Premium £79.99/month. SSL, backups, security monitoring and maintenance. Monthly rolling.",
  path: "/website-hosting",
});

export default function HostingPage() {
  const hostingFaqs = faqs.filter((f) => f.category === "Hosting" || f.q.includes("hosting payments"));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Managed website hosting",
    serviceType: "Website hosting",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: site.areaServed,
    offers: hostingPlans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.monthlyPrice.toFixed(2),
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.monthlyPrice.toFixed(2),
        priceCurrency: "GBP",
        unitCode: "MON",
      },
    })),
  };
  return (
    <>
      <PageHero
        eyebrow="Website hosting"
        title="Hosting that’s looked after — by people you can talk to."
        intro="Secure, backed-up hosting with optional maintenance and fully managed care. Monthly rolling subscriptions, billed automatically, and managed from your client portal."
      />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <h2 className="sr-only">Hosting packages</h2>
          <HostingCards showSubscribe />
          <HostingNotes />
        </div>
      </section>
      <section className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Compare plans" title="Hosting comparison" intro="Every plan is a monthly rolling subscription. Upgrade, downgrade or cancel from your secure billing portal." />
          <div className="mt-10"><HostingComparison /></div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader eyebrow="Hosting FAQ" title="Questions about hosting" />
          <FaqList items={hostingFaqs} />
        </div>
      </section>
      <CtaBand title="Need a website to host?" body="Tell us what you need and we’ll quote for the build and recommend the right hosting plan." />
      <JsonLd data={ld} />
      <JsonLd data={faqJsonLd(hostingFaqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Website hosting", path: "/website-hosting" }])} />
    </>
  );
}
