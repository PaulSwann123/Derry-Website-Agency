import Link from "next/link";
import { demoSites } from "@/content/portfolio";
import { DemoSiteView } from "./DemoSiteView";
import { ArrowRight } from "./Icons";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const list = limit ? demoSites.slice(0, limit) : demoSites;
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((d) => (
        <li key={d.slug} className="group relative flex flex-col">
          <div className="relative overflow-hidden rounded-xl border border-line bg-paper p-4">
            <div aria-hidden="true" className="relative h-56 overflow-hidden rounded-md border border-line bg-white">
              <div inert className="pointer-events-none w-[250%] origin-top-left scale-[0.4]">
                <DemoSiteView site={d} />
              </div>
            </div>
            <div aria-hidden="true" className="absolute right-6 bottom-6 h-36 w-[72px] overflow-hidden rounded-[10px] border-[3px] border-navy-900 bg-white shadow-lg">
              <div inert className="pointer-events-none w-[300%] origin-top-left scale-[0.3334]">
                <DemoSiteView site={d} />
              </div>
            </div>
            <span className="absolute top-6 left-6 rounded-full bg-navy-900 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
              Concept
            </span>
          </div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric-600">{d.industry}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">
                <Link href={`/portfolio/${d.slug}`} className="after:absolute after:inset-0">
                  {d.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-slate">Demonstration website · fictional business</p>
            </div>
            <ArrowRight className="mt-6 size-4 shrink-0 text-electric-500 transition-transform group-hover:translate-x-1" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ConceptDisclaimer() {
  return (
    <p className="rounded-lg border border-line bg-paper px-4 py-3 text-sm text-slate">
      <strong className="font-semibold text-ink">Please note:</strong> these are concept and demonstration websites for
      fictional businesses, created to show our design approach for different industries. They are not completed client
      projects.
    </p>
  );
}
