import Link from "next/link";
import type { Metadata } from "next";
import { HeroMockup } from "@/components/HeroMockup";
import { SectionHeader } from "@/components/Section";
import { ServicesGrid } from "@/components/ServicesGrid";
import { DevPricingCards } from "@/components/PricingCards";
import { HostingCards, HostingNotes } from "@/components/HostingCards";
import { PortfolioGrid, ConceptDisclaimer } from "@/components/PortfolioGrid";
import { Reasons } from "@/components/Reasons";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, Check } from "@/components/Icons";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Website Design Derry | Web Design & Hosting Northern Ireland",
    description:
      "Affordable, high-quality website design and development in Derry/Londonderry. Transparent one-time pricing from £600, with optional managed website hosting from £19.99/month.",
    path: "/",
  }),
  title: { absolute: "Website Design Derry | Web Design & Hosting Northern Ireland | Derry Website Agency" },
};

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 6);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid gap-14 pt-16 pb-24 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-24 lg:pb-32">
          <div>
            <p className="eyebrow text-electric-300">Web design · Development · Hosting — Derry/Londonderry</p>
            <h1 className="h-display mt-5">
              Your Business Deserves a <span className="text-electric-400">Better Website.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              We design and build fast, professional websites for small and growing businesses — for a clear, one-time price.
              When it’s live, we can host, secure and maintain it for you with an optional monthly plan.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/request-a-quote" className="btn-primary px-6 py-3.5">
                Get a Free Quote <ArrowRight />
              </Link>
              <Link href="/website-pricing" className="btn-ghost-light px-6 py-3.5">View Pricing</Link>
            </div>
            <ul className="mt-10 grid gap-3 text-sm text-white/75 sm:grid-cols-3">
              {[
                ["Websites from £600", "one-time payment"],
                ["Hosting from £19.99", "per month, optional"],
                ["NI · UK · Ireland", "local, remote-friendly"],
              ].map(([a, b]) => (
                <li key={a} className="border-l border-white/15 pl-4">
                  <span className="block font-semibold text-white">{a}</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <HeroMockup />
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-28" aria-labelledby="services-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="01"
              eyebrow="Services"
              title={<span id="services-title">Everything your business needs online</span>}
              intro="From a first website to a full online shop — designed, built, hosted and looked after by one team."
            />
            <Link href="/services" className="btn-outline shrink-0">All services <ArrowRight /></Link>
          </div>
          <div className="mt-12"><ServicesGrid /></div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-paper py-20 sm:py-28" aria-labelledby="pricing-title">
        <div className="container-x">
          <SectionHeader
            index="02"
            eyebrow="Website pricing"
            title={<span id="pricing-title">Transparent prices. Paid once.</span>}
            intro="Published starting prices for every package. Your website is a one-time investment — hosting is a separate, optional choice."
          />
          <div className="mt-12"><DevPricingCards /></div>
        </div>
      </section>

      {/* Hosting */}
      <section className="py-20 sm:py-28" aria-labelledby="hosting-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="03"
              eyebrow="Monthly hosting"
              title={<span id="hosting-title">Hosting and care, if you want it</span>}
              intro="Optional monthly plans that keep your website secure, backed up and up to date. Monthly rolling — no long contracts."
            />
            <Link href="/website-hosting" className="btn-outline shrink-0">Compare hosting <ArrowRight /></Link>
          </div>
          <div className="mt-12"><HostingCards /></div>
          <HostingNotes />
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-t border-line bg-paper py-20 sm:py-28" aria-labelledby="portfolio-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="04"
              eyebrow="Concept portfolio"
              title={<span id="portfolio-title">Demonstration websites, by industry</span>}
              intro="Six concept websites for fictional businesses, showing how we approach design for different sectors on desktop and mobile."
            />
            <Link href="/portfolio" className="btn-outline shrink-0">View portfolio <ArrowRight /></Link>
          </div>
          <div className="mt-8"><ConceptDisclaimer /></div>
          <div className="mt-10"><PortfolioGrid /></div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 sm:py-28" aria-labelledby="why-title">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_2fr]">
          <SectionHeader
            index="05"
            eyebrow="Why Derry Website Agency"
            title={<span id="why-title">A better way to buy a website</span>}
            intro="Straightforward pricing, honest advice and websites built to bring in business."
          />
          <Reasons />
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy-950 py-20 text-white sm:py-28" aria-labelledby="process-title">
        <div className="container-x">
          <SectionHeader
            index="06"
            tone="light"
            eyebrow="Our process"
            title={<span id="process-title">From first conversation to launch</span>}
            intro="Six clear stages, with your approval at every step — and you can follow progress in your client portal."
          />
          <div className="mt-12"><ProcessSteps tone="dark" /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeader index="07" eyebrow="FAQ" title={<span id="faq-title">Common questions</span>} intro="Clear answers about pricing, hosting and how we work." />
            <Link href="/faq" className="btn-outline mt-8">All FAQs <ArrowRight /></Link>
          </div>
          <FaqList items={homeFaqs} />
        </div>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-line bg-paper py-20 sm:py-28" aria-labelledby="contact-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeader
              index="08"
              eyebrow="Get in touch"
              title={<span id="contact-title">Let’s talk about your website</span>}
              intro="Send a quick message, or use our quotation form for a detailed estimate."
            />
            <ul className="mt-8 space-y-3 text-sm">
              {["Free, no-obligation consultation", "Written quotation before any work starts", "One-time development price, optional hosting"].map((t) => (
                <li key={t} className="flex gap-2.5"><Check className="mt-0.5 size-4 text-electric-500" />{t}</li>
              ))}
            </ul>
            <div className="mt-8 space-y-1 text-sm">
              {site.contact.email && <p>Email: <a className="font-medium text-electric-600 underline underline-offset-2" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>}
              {site.contact.phone && <p>Telephone: <a className="font-medium text-electric-600 underline underline-offset-2" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a></p>}
            </div>
            <Link href="/request-a-quote" className="btn-dark mt-8">Request a detailed quote <ArrowRight /></Link>
          </div>
          <div className="card p-6 sm:p-8"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
