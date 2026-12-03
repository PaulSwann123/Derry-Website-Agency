import type { Metadata } from "next";
import { PageHero, SectionHeader } from "@/components/Section";
import { PortfolioGrid, ConceptDisclaimer } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { getPublishedPortfolio } from "@/lib/supabase/public";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Concept Website Designs by Industry",
  description:
    "Concept and demonstration websites for restaurants, construction companies, salons, hotels, retailers and professional services firms, shown on desktop and mobile.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const clientWork = await getPublishedPortfolio().catch(() => []);
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Concept websites, designed for real industries."
        intro="Explore six demonstration websites for fictional businesses. Each shows how we’d approach design, structure and conversion for a different sector."
      />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <ConceptDisclaimer />
          <h2 className="sr-only">Concept and demonstration projects</h2>
          <div className="mt-10"><PortfolioGrid /></div>
        </div>
      </section>
      {clientWork.length > 0 && (
        <section className="border-t border-line bg-paper py-16 sm:py-24">
          <div className="container-x">
            <SectionHeader eyebrow="Client work" title="Client projects" />
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {clientWork.map((item) => (
                <li key={item.id} className="card overflow-hidden">
                  {item.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image_url} alt={`${item.title} website`} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                  )}
                  <div className="p-6">
                    {item.industry && <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric-600">{item.industry}</p>}
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    {item.summary && <p className="mt-2 text-sm text-slate">{item.summary}</p>}
                    {item.url && (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-medium text-electric-600 underline underline-offset-2">
                        Visit website<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand title="Want something like this for your business?" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
    </>
  );
}
