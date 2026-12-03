import Link from "next/link";
import { services } from "@/content/services";
import { ArrowRight } from "./Icons";

export function ServicesGrid({ limit, headingLevel = "h3" }: { limit?: number; headingLevel?: "h2" | "h3" }) {
  const list = limit ? services.slice(0, limit) : services;
  const H = headingLevel;
  return (
    <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <li key={s.slug} className="group border-r border-b border-line bg-white p-7 transition-colors hover:bg-paper">
          <p className="font-mono text-xs text-slate/70">{String(i + 1).padStart(2, "0")}</p>
          <H className="mt-6 text-lg font-semibold tracking-tight">
            <Link href={`/services#${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none relative">
              {s.title}
            </Link>
          </H>
          <p className="mt-2 text-sm leading-relaxed text-slate">{s.short}</p>
          <ArrowRight className="mt-5 size-4 text-electric-500 transition-transform group-hover:translate-x-1" />
        </li>
      ))}
    </ul>
  );
}
