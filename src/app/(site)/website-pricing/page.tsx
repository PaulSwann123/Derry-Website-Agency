import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeader } from "@/components/Section";
import { DevPricingCards } from "@/components/PricingCards";
import { HostingCards, HostingNotes } from "@/components/HostingCards";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { devPackages } from "@/content/pricing";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website Pricing — Affordable Website Design Northern Ireland",
  description:
    "Transparent website design prices: Starter from £600, Business from £1,000, Professional from £1,500 and E-commerce from £2,000. One-time payment, with optional monthly hosting.",
  path: "/website-pricing",
});

export default function PricingPage() {
  const pricingFaqs = faqs.filter((f) => f.category === "Pricing" || f.category === "Payments");
  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Website development packages",
    itemListElement: devPackages
      .filter((p) => p.fromPrice)
      .map((p) => ({
        "@type": "Offer",
        name: `${p.name} website`,
        description: p.features.join(", "),
        priceSpecification: { "@type": "PriceSpecification", minPrice: p.fromPrice, priceCurrency: "GBP" },
        seller: { "@id": `${site.url}/#organization` },
      })),
  };
  return (
    <>
      <PageHero
        eyebrow="Website pricing"
        title="Clear, published prices. One payment for your website."
        intro="Choose the package that fits your business. Website development is a one-time payment; hosting and management are separate and entirely optional."
      />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <h2 className="sr-only">Website development packages</h2>
          <DevPricingCards />
        </div>
      </section>
      <section className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Optional add-on"
            title="Monthly hosting & management"
            intro="Separate from your website build. Choose a plan at launch, change it later, or host elsewhere."
          />
          <div className="mt-12"><HostingCards /></div>
          <HostingNotes />
          <Link href="/website-hosting" className="btn-outline mt-8">Full hosting comparison</Link>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader eyebrow="Pricing FAQ" title="Questions about cost" />
          <FaqList items={pricingFaqs} />
        </div>
      </section>
      <CtaBand title="Get an exact price for your website" />
      <JsonLd data={offers} />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Website pricing", path: "/website-pricing" }])} />
    </>
  );
}
