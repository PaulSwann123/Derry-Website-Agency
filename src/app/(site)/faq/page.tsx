import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Section";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/faqs";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions — Website Design & Hosting",
  description: "Answers to common questions about website design costs, timescales, hosting, domains, payments and SEO with Derry Website Agency.",
  path: "/faq",
});

const categories = ["Pricing", "Process", "Hosting", "Payments", "Technical"] as const;

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions." intro="Can’t find what you’re looking for? Get in touch and we’ll be happy to help." />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="FAQ categories" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {categories.map((c) => (
                <li key={c}><a href={`#${c.toLowerCase()}`} className="text-sm text-slate hover:text-ink">{c}</a></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {categories.map((c) => (
              <div key={c} id={c.toLowerCase()} className="scroll-mt-24">
                <h2 className="mb-4 text-2xl font-semibold tracking-tight">{c}</h2>
                <FaqList items={faqs.filter((f) => f.category === c)} />
              </div>
            ))}
            <p className="text-slate">
              Still have a question? <Link href="/contact" className="text-electric-600 underline underline-offset-2">Contact us</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
    </>
  );
}
