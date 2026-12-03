import type { ReactNode } from "react";
import { isSupabaseConfigured } from "@/lib/config";

export function AuthShell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="container-x max-w-md">
        <div className="card p-7 sm:p-9">
          <p className="eyebrow">Client portal</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
          {intro && <p className="mt-2 text-sm text-slate">{intro}</p>}
          {!isSupabaseConfigured && (
            <p role="note" className="mt-5 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Client accounts are not available yet — authentication (Supabase) has not been configured for this website.
            </p>
          )}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
