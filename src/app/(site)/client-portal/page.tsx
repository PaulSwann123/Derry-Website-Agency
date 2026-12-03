import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Section";
import { Check } from "@/components/Icons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Client Portal",
  description: "Sign in to the Derry Website Agency client portal to track your project, request changes, view invoices and manage hosting.",
  path: "/client-portal",
});

const features = [
  "View your website development project",
  "Track project progress",
  "Submit website requirements",
  "Request website changes",
  "View and pay invoices",
  "Manage your hosting subscription",
  "Submit and track support tickets",
  "Manage your account information",
];

export default function ClientPortalPage() {
  return (
    <>
      <PageHero eyebrow="Client portal" title="Your project, invoices and hosting — in one place." intro="Every client gets secure access to their own dashboard.">
        <div className="flex flex-wrap gap-3">
          <Link href="/login?next=/portal" className="btn-primary">Sign in</Link>
          <Link href="/signup" className="btn-ghost-light">Create an account</Link>
        </div>
      </PageHero>
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section">What you can do</h2>
            <p className="lead mt-4">Your portal is private to your account. Only you and the Derry Website Agency team can see your project information.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex gap-2.5 rounded-lg border border-line p-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-electric-500" />{f}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
