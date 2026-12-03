import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demoSites, getDemoSite } from "@/content/portfolio";
import { DemoSiteView } from "@/components/DemoSiteView";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, Check } from "@/components/Icons";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return demoSites.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDemoSite(slug);
  if (!d) return {};
  return pageMetadata({
    title: `${d.industry} Website Design — Concept Project`,
    description: `A concept ${d.industry.toLowerCase()} website design by Derry Website Agency, shown on desktop and mobile. ${d.brief}`,
    path: `/portfolio/${d.slug}`,
  });
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDemoSite(slug);
  if (!d) notFound();
  const idx = demoSites.findIndex((x) => x.slug === slug);
  const next = demoSites[(idx + 1) % demoSites.length];
  const domain = d.name.toLowerCase().replace(/[^a-z]+/g, "");

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="container-x relative py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-white/50">
            <Link href="/portfolio" className="hover:text-white">Portfolio</Link> / <span aria-current="page">{d.industry}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-electric-500 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em]">Concept project</span>
            <span className="text-sm text-white/60">Fictional business · not a client project</span>
          </div>
          <h1 className="h-display mt-5">{d.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">A demonstration {d.industry.toLowerCase()} website. {d.brief}</p>

          <figure className="mt-14">
            <div className="relative" aria-hidden="true">
              <BrowserFrame url={`https://www.${domain}.example`} className="h-[420px] sm:h-[560px] lg:mr-48">
                <div inert><DemoSiteView site={d} /></div>
              </BrowserFrame>
              <PhoneFrame className="mx-auto mt-8 h-[520px] w-[260px] lg:absolute lg:right-0 lg:-bottom-10 lg:mt-0">
                <div inert><DemoSiteView site={d} /></div>
              </PhoneFrame>
            </div>
            <figcaption className="mt-6 text-sm text-white/55 lg:mt-14">
              Desktop and mobile previews of the {d.name} concept. Scroll inside each device to explore the layout.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="eyebrow">The brief</h2>
            <p className="mt-4 leading-relaxed text-slate">{d.brief}</p>
            <p className="mt-6 text-sm">Suggested package: <strong>{d.suggestedPackage}</strong></p>
          </div>
          <div>
            <h2 className="eyebrow">Our approach</h2>
            <ul className="mt-4 space-y-3">
              {d.approach.map((a) => <li key={a} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-electric-500" />{a}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Key features</h2>
            <ul className="mt-4 space-y-3">
              {d.features.map((a) => <li key={a} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-electric-500" />{a}</li>)}
            </ul>
          </div>
        </div>
        <div className="container-x mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link href="/portfolio" className="btn-outline">All concepts</Link>
          <Link href={`/portfolio/${next.slug}`} className="btn-dark">Next: {next.industry} <ArrowRight /></Link>
        </div>
      </section>
      <CtaBand title={`Need a website for your ${d.industry.toLowerCase().replace(" company", " business")}?`} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: d.industry, path: `/portfolio/${d.slug}` }])} />
    </>
  );
}
