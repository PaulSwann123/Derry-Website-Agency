import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeader } from "@/components/Section";
import { Reasons } from "@/components/Reasons";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { getContentBlock } from "@/lib/supabase/public";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Web Design Agency in Derry/Londonderry",
  description:
    "Derry Website Agency is a web design, development and hosting agency based in Derry/Londonderry, Northern Ireland, building affordable, high-quality websites for businesses across the UK and Ireland.",
  path: "/about",
});

export default async function AboutPage() {
  // Optional owner-written story, editable in Admin → Content (key: "about_story").
  const story = await getContentBlock("about_story").catch(() => null);
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Derry/Londonderry web agency built around clarity."
        intro="We help small and medium-sized businesses, entrepreneurs and startups get online properly — with websites that look the part, load quickly and turn visitors into customers."
      />
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeader eyebrow="Who we are" title="Premium websites, without the agency mystery" />
          <div className="space-y-5 text-lg leading-relaxed text-slate">
            {story ? (
              story.body.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <>
                <p>
                  Derry Website Agency designs, builds and hosts websites for businesses in Derry/Londonderry, across Northern
                  Ireland, the rest of the United Kingdom and the Republic of Ireland.
                </p>
                <p>
                  We believe buying a website should be straightforward. That’s why we publish our prices, put everything in
                  a written quotation before we start, and keep website development and hosting completely separate — you pay
                  once for your website, and hosting is an optional monthly choice.
                </p>
                <p>
                  Every project is designed for the business it represents. We focus on clear structure, fast performance,
                  accessibility and solid search engine foundations — the things that make a website work hard for you.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_2fr]">
          <SectionHeader eyebrow="What we stand for" title="How we work with clients" />
          <Reasons />
        </div>
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Our process" title="Six stages, no surprises" />
          <div className="mt-12"><ProcessSteps /></div>
          <p className="mt-10 text-slate">
            Want to see our approach in practice? Browse our{" "}
            <Link href="/portfolio" className="text-electric-600 underline underline-offset-2">concept portfolio</Link>.
          </p>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
