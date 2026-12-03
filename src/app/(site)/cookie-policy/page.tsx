import type { Metadata } from "next";
import { LegalPage, ContactLine } from "@/components/LegalPage";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How Derry Website Agency uses cookies, and how to change your cookie preferences.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        Cookies are small text files stored on your device. Under the UK GDPR and the Privacy and Electronic Communications
        Regulations (PECR), we only use non-essential cookies with your consent.
      </p>
      <p>
        <CookieSettingsButton className="btn-dark no-underline" />
      </p>

      <h2>Strictly necessary cookies</h2>
      <p>These are required for the website to work and cannot be switched off.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b border-line text-left"><th className="py-2 pr-4">Cookie</th><th className="py-2 pr-4">Purpose</th><th className="py-2">Duration</th></tr></thead>
          <tbody className="text-slate">
            <tr className="border-b border-line"><td className="py-2 pr-4 font-mono">dwa_consent</td><td className="py-2 pr-4">Remembers your cookie choices</td><td className="py-2">6 months</td></tr>
            <tr className="border-b border-line"><td className="py-2 pr-4 font-mono">sb-*-auth-token</td><td className="py-2 pr-4">Keeps you signed in to the client portal (Supabase)</td><td className="py-2">Session / until sign-out</td></tr>
            <tr className="border-b border-line"><td className="py-2 pr-4 font-mono">__stripe_mid, __stripe_sid</td><td className="py-2 pr-4">Fraud prevention, set by Stripe during payment on Stripe-hosted pages</td><td className="py-2">Up to 1 year</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Analytics cookies (optional)</h2>
      <p>
        If enabled and you consent, we use Google Analytics to understand how visitors use the website. These cookies are
        not set unless you choose “Accept all” or switch analytics on in your cookie settings.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b border-line text-left"><th className="py-2 pr-4">Cookie</th><th className="py-2 pr-4">Purpose</th><th className="py-2">Duration</th></tr></thead>
          <tbody className="text-slate">
            <tr className="border-b border-line"><td className="py-2 pr-4 font-mono">_ga, _ga_*</td><td className="py-2 pr-4">Distinguishes visitors for usage statistics</td><td className="py-2">Up to 2 years</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Changing your mind</h2>
      <p>
        You can change or withdraw consent at any time using “Cookie settings” in the website footer. Withdrawing consent
        removes analytics cookies we have set. You can also block or delete cookies in your browser settings.
      </p>
      <h2>Contact</h2>
      <p>Questions about cookies can be sent <ContactLine />.</p>
    </LegalPage>
  );
}
