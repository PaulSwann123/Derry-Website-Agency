import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Web Design Derry/Londonderry",
  description: "Contact Derry Website Agency about website design, development, hosting or maintenance in Derry/Londonderry, Northern Ireland, the UK and Ireland.",
  path: "/contact",
});

export default function ContactPage() {
  const hasDirect = site.contact.email || site.contact.phone || site.contact.address;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk." intro="Questions about a new website, hosting or an existing project? Send us a message and we’ll reply by email." />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold">Looking for a price?</h2>
              <p className="mt-2 text-slate">Our quotation form gives you an instant estimate and tells us everything we need.</p>
              <Link href="/request-a-quote" className="btn-primary mt-4">Request a quote</Link>
            </div>
            <div>
              <h2 className="text-lg font-semibold">Existing clients</h2>
              <p className="mt-2 text-slate">For technical support, please submit a ticket in your client portal so we can track it properly.</p>
              <Link href="/portal/support" className="btn-outline mt-4">Open a support ticket</Link>
            </div>
            {hasDirect && (
              <div>
                <h2 className="text-lg font-semibold">Direct contact</h2>
                <address className="mt-2 space-y-1 not-italic text-slate">
                  {site.contact.email && <p>Email: <a className="text-electric-600 underline underline-offset-2" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>}
                  {site.contact.phone && <p>Telephone: <a className="text-electric-600 underline underline-offset-2" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a></p>}
                  {site.contact.address && <p>{site.contact.address}</p>}
                </address>
              </div>
            )}
            <div>
              <h2 className="text-lg font-semibold">Where we work</h2>
              <p className="mt-2 text-slate">Based in Derry/Londonderry, working with businesses across Northern Ireland, the UK and the Republic of Ireland.</p>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-semibold">Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
