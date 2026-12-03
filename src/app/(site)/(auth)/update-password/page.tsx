import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { UpdatePasswordForm } from "@/components/AuthForms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Choose a new password", description: "Choose a new password.", path: "/update-password", noIndex: true });

export default function UpdatePasswordPage() {
  return (
    <AuthShell title="Choose a new password">
      <UpdatePasswordForm />
    </AuthShell>
  );
}
