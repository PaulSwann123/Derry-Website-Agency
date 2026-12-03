import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { SignupForm } from "@/components/AuthForms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Create an account", description: "Create a client portal account.", path: "/signup", noIndex: true });

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" intro="Use the same email address you used for your quotation so we can link your project.">
      <SignupForm />
    </AuthShell>
  );
}
