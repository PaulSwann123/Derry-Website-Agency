import type { Metadata } from "next";
import { AppShell } from "@/components/app/AppShell";
import { requireAdmin } from "@/lib/auth";

// Always render per request: these pages depend on the signed-in user.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/quotes", label: "Quotations" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/invoices", label: "Invoices" },
  { href: "/admin/subscriptions", label: "Subscriptions" },
  { href: "/admin/tickets", label: "Support tickets" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/content", label: "Website content" },
  { href: "/admin/analytics", label: "Analytics" },
];

/** Server-side gate: non-admins are redirected before any admin data is queried. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  return (
    <AppShell area="Admin" nav={nav} email={user.email} extraLink={{ href: "/portal", label: "Client view" }}>
      {children}
    </AppShell>
  );
}
