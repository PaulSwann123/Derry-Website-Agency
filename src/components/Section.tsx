import type { ReactNode } from "react";

export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as: H = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${tone === "light" ? "text-electric-300" : ""}`}>
        {index && <span className="mr-2 opacity-60">{index}</span>}
        {eyebrow}
      </p>
      <H className={`h-section mt-3 ${tone === "light" ? "text-white" : ""}`}>{title}</H>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${tone === "light" ? "text-white/70" : "text-slate"}`}>{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="container-x relative py-16 sm:py-24">
        <p className="eyebrow text-electric-300">{eyebrow}</p>
        <h1 className="h-display mt-4 max-w-4xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
