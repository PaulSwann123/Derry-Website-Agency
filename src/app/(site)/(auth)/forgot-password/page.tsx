import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { ForgotForm } from "@/components/AuthForms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Reset password", description: "Reset your client portal password.", path: "/forgot-password", noIndex: true });

export default function ForgotPage() {
  return (
    <AuthShell title="Reset your password" intro="We’ll email you a secure link to choose a new password.">
      <ForgotForm />
    </AuthShell>
  );
}
