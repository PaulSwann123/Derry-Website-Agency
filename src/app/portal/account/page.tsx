import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { PageTitle, Panel } from "@/components/app/AppShell";
import { updateAccount } from "../actions";

export default async function AccountPage() {
  const { user, profile } = await requireUser("/portal/account");
  return (
    <>
      <PageTitle title="Account" intro="Manage your contact details and security." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Your details">
          <ActionForm action={updateAccount} resetOnSuccess={false}>
            <div><label htmlFor="email" className="field-label">Email address</label><input id="email" value={user.email ?? ""} disabled className="field bg-paper" /><p className="mt-1 text-xs text-slate">To change your login email, please contact support.</p></div>
            <div><label htmlFor="full_name" className="field-label">Full name</label><input id="full_name" name="full_name" defaultValue={profile?.full_name ?? ""} required className="field" autoComplete="name" /></div>
            <div><label htmlFor="business_name" className="field-label">Business name</label><input id="business_name" name="business_name" defaultValue={profile?.business_name ?? ""} className="field" autoComplete="organization" /></div>
            <div><label htmlFor="phone" className="field-label">Telephone</label><input id="phone" name="phone" type="tel" defaultValue={profile?.phone ?? ""} className="field" autoComplete="tel" /></div>
            <div><SubmitButton>Save details</SubmitButton></div>
          </ActionForm>
        </Panel>
        <div className="grid content-start gap-6">
          <Panel title="Security">
            <p className="text-sm text-slate">Change your password using a secure email link.</p>
            <Link href="/forgot-password" className="btn-outline mt-4">Change password</Link>
          </Panel>
          <Panel title="Your data">
            <p className="text-sm text-slate">
              You can request a copy of your data or ask us to delete your account under UK GDPR. Please raise a{" "}
              <Link href="/portal/support" className="text-electric-600 underline">support ticket</Link> and we’ll respond within one month. See our{" "}
              <Link href="/privacy-policy" className="text-electric-600 underline">privacy policy</Link>.
            </p>
          </Panel>
        </div>
      </div>
    </>
  );
}
