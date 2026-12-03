import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Sign in", description: "Sign in to your client portal.", path: "/login", noIndex: true });

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/portal";
  return (
    <AuthShell title="Sign in" intro="Access your project, invoices, hosting and support.">
      {sp.error === "auth_callback" && <p role="alert" className="mb-4 text-sm text-red-700">That link is invalid or has expired. Please try again.</p>}
      <LoginForm next={next} />
    </AuthShell>
  );
}
