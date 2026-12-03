import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { NavLinks } from "./NavLinks";

export function AppShell({
  area,
  nav,
  email,
  extraLink,
  children,
}: {
  area: string;
  nav: { href: string; label: string }[];
  email?: string | null;
  extraLink?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-paper">
      <a href="#app-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-electric-500 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden rounded-full bg-navy-900 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white sm:inline">{area}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {extraLink && <a href={extraLink.href} className="hidden font-medium text-electric-600 hover:underline sm:inline">{extraLink.label}</a>}
            {email && <span className="hidden text-slate md:inline">{email}</span>}
            <form action="/auth/signout" method="post">
              <button className="btn-outline px-3 py-1.5">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[210px_1fr]">
        <nav aria-label={`${area} navigation`}>
          <NavLinks items={nav} />
        </nav>
        <main id="app-main" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ title, intro, actions }: { title: string; intro?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {intro && <p className="mt-1 text-sm text-slate">{intro}</p>}
      </div>
      {actions}
    </div>
  );
}

export function Panel({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="card p-6">
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-line px-4 py-6 text-center text-sm text-slate">{children}</p>;
}

const tone: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800",
  active: "bg-emerald-50 text-emerald-800",
  launched: "bg-emerald-50 text-emerald-800",
  done: "bg-emerald-50 text-emerald-800",
  resolved: "bg-emerald-50 text-emerald-800",
  accepted: "bg-emerald-50 text-emerald-800",
  open: "bg-electric-50 text-electric-600",
  new: "bg-electric-50 text-electric-600",
  in_progress: "bg-amber-50 text-amber-800",
  past_due: "bg-red-50 text-red-700",
  uncollectible: "bg-red-50 text-red-700",
  urgent: "bg-red-50 text-red-700",
  declined: "bg-slate-100 text-slate-600",
  void: "bg-slate-100 text-slate-600",
  closed: "bg-slate-100 text-slate-600",
  canceled: "bg-slate-100 text-slate-600",
};

export function Badge({ value }: { value: string | null | undefined }) {
  if (!value) return null;
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${tone[value] ?? "bg-slate-100 text-slate-700"}`}>
      {value.replace(/_/g, " ")}
    </span>
  );
}

export function Notice({ type = "info", children }: { type?: "info" | "error" | "success"; children: ReactNode }) {
  const cls =
    type === "error" ? "border-red-200 bg-red-50 text-red-800" : type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-electric-100 bg-electric-50 text-ink";
  return <div role={type === "error" ? "alert" : "status"} className={`mb-6 rounded-lg border px-4 py-3 text-sm ${cls}`}>{children}</div>;
}

export const gbp = (pence: number | null | undefined) =>
  pence == null ? "—" : new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

export const ukDate = (v: string | null | undefined) =>
  v ? new Date(v).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
