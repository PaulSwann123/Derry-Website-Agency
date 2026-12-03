import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="container-x py-14 sm:py-20">
          <p className="eyebrow">Legal</p>
          <h1 className="h-section mt-3">{title}</h1>
          <p className="mt-3 text-sm text-slate">Last updated: {site.legalLastUpdated}</p>
        </div>
      </section>
      <article className="container-x prose-legal max-w-3xl py-14 sm:py-20">{children}</article>
    </>
  );
}

export function ContactLine() {
  return site.contact.email ? (
    <>by email at <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or via our <Link href="/contact">contact page</Link></>
  ) : (
    <>via our <Link href="/contact">contact page</Link></>
  );
}

export function ControllerLine() {
  const { entityName, companyNumber, icoRegistration } = site.legal;
  return (
    <p>
      The data controller is {entityName}, based in Derry/Londonderry, Northern Ireland
      {site.contact.address ? <> ({site.contact.address})</> : null}.
      {companyNumber && <> Company number: {companyNumber}.</>}
      {icoRegistration && <> ICO registration number: {icoRegistration}.</>}
    </p>
  );
}
