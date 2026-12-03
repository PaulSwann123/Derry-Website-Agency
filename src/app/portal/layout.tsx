import type { Metadata } from "next";
import { AppShell } from "@/components/app/AppShell";
import { requireUser } from "@/lib/auth";

// Always render per request: these pages depend on the signed-in user.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Client portal", robots: { index: false, follow: false } };

const nav = [
  { href: "/portal", label: "Overview" },
  { href: "/portal/project", label: "Project progress" },
  { href: "/portal/requests", label: "Requirements & changes" },
  { href: "/portal/billing", label: "Invoices & hosting" },
  { href: "/portal/support", label: "Support tickets" },
  { href: "/portal/account", label: "Account" },
];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await requireUser("/portal");
  return (
    <AppShell area="Client portal" nav={nav} email={user.email} extraLink={profile?.role === "admin" ? { href: "/admin", label: "Admin dashboard" } : undefined}>
      {children}
    </AppShell>
  );
}
