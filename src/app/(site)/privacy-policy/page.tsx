import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, ContactLine, ControllerLine } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Derry Website Agency collects, uses and protects personal data under UK GDPR.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how Derry Website Agency (“we”, “us”) collects and uses personal data when you use this
        website, request a quotation, become a client or use our client portal. We process personal data in line with the
        UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
      </p>
      <h2>Who we are</h2>
      <ControllerLine />
      <p>You can contact us about privacy matters <ContactLine />.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Enquiry and quotation details</strong> — name, business name, email, telephone, industry, existing website address, project requirements, budget and any information you choose to provide.</li>
        <li><strong>Account information</strong> — if you create a client portal account: name, email, business name, telephone and login credentials (passwords are stored in hashed form by our authentication provider).</li>
        <li><strong>Project and support records</strong> — requirements, change requests, support tickets and messages you submit.</li>
        <li><strong>Billing information</strong> — invoices, payment status and subscription details. Card details are entered directly with Stripe and are never seen or stored by us.</li>
        <li><strong>Technical data</strong> — IP address and basic request information in server logs, used for security and preventing abuse.</li>
        <li><strong>Analytics data</strong> — only if you consent to analytics cookies. See our <Link href="/cookie-policy">cookie policy</Link>.</li>
      </ul>

      <h2>How and why we use it</h2>
      <ul>
        <li>To respond to enquiries and prepare quotations — <em>legitimate interests</em> and taking steps at your request before entering into a contract.</li>
        <li>To deliver website development, hosting and support services — <em>performance of a contract</em>.</li>
        <li>To take payments, issue invoices and manage subscriptions — <em>performance of a contract</em> and <em>legal obligation</em> (accounting and tax records).</li>
        <li>To keep our website and systems secure — <em>legitimate interests</em>.</li>
        <li>To understand how our website is used — <em>consent</em>, which you can withdraw at any time via “Cookie settings” in the footer.</li>
      </ul>
      <p>We do not sell your personal data and we do not use it for automated decision-making.</p>

      <h2>Who we share it with</h2>
      <p>We use trusted service providers (“processors”) who handle data on our behalf under written agreements:</p>
      <ul>
        <li><strong>Supabase</strong> — database and authentication for enquiries and the client portal.</li>
        <li><strong>Stripe</strong> — payment processing, invoices and subscription billing.</li>
        <li><strong>Our website hosting provider</strong> — to serve this website.</li>
        <li><strong>Google Analytics</strong> — only if you have consented to analytics cookies.</li>
      </ul>
      <p>
        Some providers may process data outside the UK. Where they do, we rely on appropriate safeguards such as UK
        adequacy regulations or the International Data Transfer Agreement / Addendum.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Enquiries that do not become projects: up to 24 months, then deleted.</li>
        <li>Client, project and support records: for the duration of our relationship and up to 6 years afterwards.</li>
        <li>Financial records: as required by UK tax law (normally 6 years).</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You have the right to access, correct or delete your personal data, to restrict or object to processing, to data
        portability, and to withdraw consent at any time. To exercise these rights, contact us <ContactLine />. We will
        respond within one month.
      </p>
      <p>
        If you are unhappy with how we handle your data you can complain to the Information Commissioner’s Office (ICO) at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer" target="_blank">ico.org.uk</a>. Clients in the
        Republic of Ireland may also contact the Data Protection Commission.
      </p>

      <h2>Security</h2>
      <p>
        Data is transmitted over encrypted connections. Access to client data is restricted by account-level permissions
        in our database, and only authorised staff can access administrative records.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last revised.</p>
    </LegalPage>
  );
}
