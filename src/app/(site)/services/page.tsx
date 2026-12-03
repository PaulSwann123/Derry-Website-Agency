import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Section";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Check } from "@/components/Icons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Web Design, Development, E-commerce & SEO Services",
  description:
    "Website design, development, e-commerce, redesigns, landing pages, SEO, hosting and website maintenance for businesses in Derry and across Northern Ireland.",
  path: "/services",
});

export default function ServicesPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: site.areaServed,
      },
    })),
  };
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Website design, development and hosting — under one roof."
        intro="Whatever stage your business is at, we can design, build, host and maintain a website that works as hard as you do."
      >
        <Link href="/request-a-quote" className="btn-primary">Get a free quote</Link>
      </PageHero>
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <nav aria-label="Services on this page" className="mb-14 flex flex-wrap gap-2">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-slate hover:border-ink hover:text-ink">
                {s.title}
              </a>
            ))}
          </nav>
          <div className="divide-y divide-line border-y border-line">
            {services.map((s, i) => (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-24 gap-6 py-12 lg:grid-cols-[80px_1fr_1fr]">
                <p className="font-mono text-sm text-electric-600">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate">{s.description}</p>
                </div>
                <ul className="space-y-2.5 lg:pt-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5"><Check className="mt-0.5 size-4 text-electric-500" />{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
