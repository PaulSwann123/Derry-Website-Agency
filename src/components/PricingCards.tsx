import Link from "next/link";
import { devPackages, formatGBP, pricingNotes } from "@/content/pricing";
import { Check } from "./Icons";

export function DevPricingCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const main = devPackages.filter((p) => p.id !== "custom");
  const custom = devPackages.find((p) => p.id === "custom")!;
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {main.map((p) => (
          <article
            key={p.id}
            className={`relative flex flex-col rounded-xl border p-7 ${p.highlight ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white"}`}
          >
            {p.highlight && (
              <p className="absolute -top-3 left-7 rounded-full bg-electric-500 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white">
                Popular choice
              </p>
            )}
            <H className="text-lg font-semibold">{p.name}</H>
            <p className={`mt-1 text-sm ${p.highlight ? "text-white/65" : "text-slate"}`}>{p.summary}</p>
            <p className="mt-6 flex items-baseline gap-1.5">
              <span className={`text-sm ${p.highlight ? "text-white/65" : "text-slate"}`}>From</span>
              <span className="text-4xl font-semibold tracking-tight">{formatGBP(p.fromPrice!)}</span>
            </p>
            <p className={`mt-1 font-mono text-[11px] uppercase tracking-[0.14em] ${p.highlight ? "text-electric-300" : "text-electric-600"}`}>
              One-time payment
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className={`mt-0.5 size-4 shrink-0 ${p.highlight ? "text-electric-300" : "text-electric-500"}`} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/request-a-quote?package=${p.id}`}
              className={`mt-8 ${p.highlight ? "btn-primary" : "btn-outline"}`}
              aria-label={`Get a quote for the ${p.name} package`}
            >
              Get a quote
            </Link>
          </article>
        ))}
      </div>
      <article className="mt-4 grid gap-6 rounded-xl border border-line bg-paper p-7 lg:grid-cols-[1fr_2fr_auto] lg:items-center">
        <div>
          <H className="text-lg font-semibold">{custom.name}</H>
          <p className="mt-1 text-2xl font-semibold tracking-tight">Bespoke quote</p>
        </div>
        <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {custom.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-electric-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Link href="/request-a-quote?package=custom" className="btn-dark">Discuss your project</Link>
      </article>
      <PricingModelNote />
    </div>
  );
}

export function PricingModelNote() {
  return (
    <div className="mt-6 grid gap-4 rounded-xl border border-electric-100 bg-electric-50 p-6 text-sm sm:grid-cols-2">
      <p>
        <span className="font-semibold text-ink">Website development — one-time payment.</span>{" "}
        <span className="text-slate">{pricingNotes.oneTime}</span>
      </p>
      <p>
        <span className="font-semibold text-ink">Hosting — optional monthly subscription.</span>{" "}
        <span className="text-slate">{pricingNotes.hostingSeparate}</span>
      </p>
      <p className="text-slate sm:col-span-2">{pricingNotes.estimate}</p>
    </div>
  );
}
