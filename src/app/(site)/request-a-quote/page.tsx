import type { Metadata } from "next";
import { PageHero } from "@/components/Section";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Request a Free Website Quote",
  description:
    "Get a free, no-obligation website quote from Derry Website Agency. See an instant estimate for your one-time development cost and optional monthly hosting.",
  path: "/request-a-quote",
});

export default async function QuotePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const pkg = typeof sp.package === "string" ? sp.package : undefined;
  const hosting = typeof sp.hosting === "string" ? sp.hosting : undefined;
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Get a free website quote."
        intro="Four short steps. You’ll see an estimated one-time development cost and optional monthly hosting cost as you go — we’ll then confirm everything in a written quotation."
      />
      <section className="bg-paper py-12 sm:py-20">
        <div className="container-x">
          <QuoteForm initialPackage={pkg} initialHosting={hosting} />
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Request a quote", path: "/request-a-quote" }])} />
    </>
  );
}
