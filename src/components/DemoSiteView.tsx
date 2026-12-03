import type { CSSProperties } from "react";
import type { DemoSite } from "@/content/portfolio";

/**
 * Renders a fictional concept website. Uses CSS container queries, so the
 * same component shows a genuine desktop layout in a browser frame and a
 * genuine mobile layout in a phone frame.
 */
export function DemoSiteView({ site }: { site: DemoSite }) {
  const p = site.palette;
  const vars = {
    "--d-bg": p.bg,
    "--d-surface": p.surface,
    "--d-text": p.text,
    "--d-muted": p.muted,
    "--d-accent": p.accent,
    "--d-accent-text": p.accentText,
  } as CSSProperties;
  const logoFont =
    site.logoStyle === "serif" ? "font-serif italic" : site.logoStyle === "mono" ? "font-mono uppercase tracking-widest" : "font-sans font-bold tracking-tight";
  const headFont = site.logoStyle === "serif" ? "font-serif" : "font-sans";

  return (
    <div className="@container min-h-full bg-[var(--d-bg)] text-[var(--d-text)]" style={vars}>
      {/* Nav */}
      <div className="flex items-center justify-between px-4 py-3 @lg:px-8 @lg:py-4">
        <span className={`text-[13px] @lg:text-[15px] ${logoFont}`}>{site.name}</span>
        <div className="hidden items-center gap-5 text-[11px] text-[var(--d-muted)] @lg:flex">
          {site.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
          <span className="rounded bg-[var(--d-accent)] px-2.5 py-1 font-semibold text-[var(--d-accent-text)]">{site.cta}</span>
        </div>
        <span className="flex flex-col gap-[3px] @lg:hidden" aria-hidden="true">
          <span className="h-px w-4 bg-current" />
          <span className="h-px w-4 bg-current" />
        </span>
      </div>

      {/* Hero */}
      <div className="grid gap-5 px-4 pt-4 pb-6 @lg:grid-cols-[1.1fr_1fr] @lg:items-center @lg:px-8 @lg:pt-8 @lg:pb-10">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--d-accent)] @lg:text-[10px]">{site.eyebrow}</p>
          <p className={`mt-2 text-[22px] leading-[1.08] tracking-tight @lg:text-[30px] ${headFont}`}>{site.headline}</p>
          <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--d-muted)] @lg:text-[12px]">{site.sub}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded bg-[var(--d-accent)] px-3 py-1.5 text-[10px] font-semibold text-[var(--d-accent-text)] @lg:text-[11px]">
              {site.cta}
            </span>
            <span className="rounded border border-current/25 px-3 py-1.5 text-[10px] font-medium @lg:text-[11px]">{site.secondaryCta}</span>
          </div>
        </div>
        <ImageBlock seed={site.slug} />
      </div>

      {/* Highlights */}
      <div className="grid gap-2 px-4 pb-6 @md:grid-cols-3 @lg:gap-3 @lg:px-8 @lg:pb-8">
        {site.highlights.map((h) => (
          <div key={h.title} className="rounded-md bg-[var(--d-surface)] p-3 ring-1 ring-current/10">
            <p className="text-[11px] font-semibold @lg:text-[12px]">{h.title}</p>
            <p className="mt-0.5 text-[10px] text-[var(--d-muted)] @lg:text-[11px]">{h.body}</p>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="px-4 pb-8 @lg:px-8">
        <p className={`text-[15px] @lg:text-[17px] ${headFont}`}>{site.listTitle}</p>
        <div className="mt-2 divide-y divide-current/10 border-y border-current/10">
          {site.list.map((l) => (
            <div key={l.name} className="flex items-center justify-between py-2 text-[11px]">
              <span>{l.name}</span>
              <span className="text-[var(--d-muted)]">{l.detail}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-md bg-[var(--d-accent)] p-4 text-[var(--d-accent-text)]">
          <p className="text-[12px] font-semibold">{site.cta}</p>
          <p className="mt-0.5 text-[10px] opacity-80">Concept call-to-action block</p>
        </div>
      </div>
    </div>
  );
}

/** Abstract, photograph-free image placeholder in the demo's palette. */
function ImageBlock({ seed }: { seed: string }) {
  const n = seed.length % 3;
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[var(--d-surface)] ring-1 ring-current/10">
      <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 10px)" }} />
      <div
        className="absolute bg-[var(--d-accent)]"
        style={
          n === 0
            ? { left: "12%", top: "18%", width: "46%", height: "64%", borderRadius: "999px 999px 6px 6px" }
            : n === 1
              ? { right: "10%", bottom: "12%", width: "52%", height: "52%", borderRadius: "6px" }
              : { left: "20%", bottom: "0", width: "60%", height: "70%", borderRadius: "50% 50% 0 0" }
        }
      />
      <div className="absolute right-3 bottom-3 h-2 w-12 rounded-full bg-current opacity-20" />
    </div>
  );
}
