import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, ContactLine } from "@/components/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions for website development, hosting subscriptions and use of the Derry Website Agency website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>
        These terms apply to the website development, hosting and related services provided by {site.legal.entityName} (“we”,
        “us”) and to your use of this website. Your written quotation forms part of your agreement with us; if anything in
        the quotation conflicts with these terms, the quotation takes priority.
      </p>

      <h2>1. Quotations and prices</h2>
      <p>
        Prices shown on this website are starting prices in pounds sterling (GBP). Online estimates are indicative only. The
        price for your project is the price stated in your written quotation, which is valid for 30 days unless stated
        otherwise.
      </p>

      <h2>2. Website development</h2>
      <ul>
        <li>Website development is charged as a one-time fee, as set out in your quotation.</li>
        <li>We may require a deposit before work begins. Deposit and payment stages are set out in your quotation.</li>
        <li>Each package includes the number of revision rounds stated. Additional changes or work outside the agreed scope will be quoted separately before it is carried out.</li>
        <li>You are responsible for providing content (text, images, logos) and for having the right to use it.</li>
        <li>On full payment, you own the finished website design and content created specifically for you, excluding third-party software, fonts, plugins or licensed assets, which remain subject to their own licences.</li>
      </ul>

      <h2>3. Hosting and management subscriptions</h2>
      <ul>
        <li>Hosting plans are optional and separate from website development.</li>
        <li>Subscriptions are billed monthly in advance by automatic recurring payment through Stripe and continue on a monthly rolling basis until cancelled.</li>
        <li>You may upgrade, downgrade or cancel through the billing portal in your client account. Cancellation takes effect at the end of the current billing period; we do not refund partial months unless required by law.</li>
        <li>Domain registration and renewal are charged separately.</li>
        <li>Advanced web applications and high-resource websites may require a bespoke hosting quotation.</li>
        <li>We take reasonable steps to keep hosted websites available and secure but do not guarantee uninterrupted availability.</li>
        <li>Premium Hosting includes up to 60 minutes of minor content changes per month. Unused time does not carry over.</li>
        <li>If a payment fails and remains unpaid after reasonable reminders, we may suspend hosting services until the balance is paid.</li>
      </ul>

      <h2>4. Payments</h2>
      <p>
        Payments are processed securely by Stripe. Invoices are payable by the due date stated. We may pause work on a project
        while an invoice is overdue.
      </p>

      <h2>5. Your responsibilities</h2>
      <p>
        You must not use our hosting for unlawful content, spam, malware or activity that could harm our systems or other
        customers. You are responsible for keeping your client portal login secure.
      </p>

      <h2>6. Liability</h2>
      <p>
        Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or anything else
        that cannot be limited by law. Otherwise, our total liability in connection with a project or subscription is limited
        to the amount you paid us for that project or, for hosting, in the 12 months before the claim. We are not liable for
        indirect losses such as loss of profit or business. If you are a consumer, your statutory rights are not affected.
      </p>

      <h2>7. Cancellation of projects</h2>
      <p>
        If you cancel a website project after work has begun, you will be charged for work completed up to the point of
        cancellation, which may be deducted from any deposit paid.
      </p>

      <h2>8. Use of this website</h2>
      <p>
        Content on this website is provided for general information. The portfolio shows concept and demonstration designs
        for fictional businesses unless clearly labelled as client work.
      </p>

      <h2>9. Privacy</h2>
      <p>We handle personal data as described in our <Link href="/privacy-policy">privacy policy</Link>.</p>

      <h2>10. Governing law</h2>
      <p>These terms are governed by the law of Northern Ireland and disputes are subject to the jurisdiction of the courts of Northern Ireland.</p>

      <h2>Contact</h2>
      <p>Questions about these terms can be sent <ContactLine />.</p>
    </LegalPage>
  );
}
