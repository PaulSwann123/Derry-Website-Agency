"use client";
import { useId, useState } from "react";
import { demoSites } from "@/content/portfolio";
import { DemoSiteView } from "./DemoSiteView";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";

/** Interactive desktop + mobile mockups: switch industry, scroll inside each device. */
export function HeroMockup() {
  const [active, setActive] = useState(0);
  const id = useId();
  const site = demoSites[active];
  const slug = site.name.toLowerCase().replace(/[^a-z]+/g, "");

  return (
    <div>
      <div role="tablist" aria-label="Concept website previews" className="mb-4 flex flex-wrap gap-1.5">
        {demoSites.map((d, i) => (
          <button
            key={d.slug}
            role="tab"
            type="button"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const next = (active + (e.key === "ArrowRight" ? 1 : -1) + demoSites.length) % demoSites.length;
                setActive(next);
                document.getElementById(`${id}-tab-${next}`)?.focus();
              }
            }}
            className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white/70 transition-colors hover:border-white/40 hover:text-white aria-selected:border-electric-500 aria-selected:bg-electric-500 aria-selected:text-white"
          >
            {d.industry.replace(" company", "").replace(" business", "")}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="relative"
      >
        <p className="sr-only">
          Concept website for a fictional {site.industry.toLowerCase()}, “{site.name}”, shown on desktop and mobile. Scroll inside
          each device to explore.
        </p>
        <div aria-hidden="true">
          <BrowserFrame url={`https://www.${slug}.example`} className="h-[340px] sm:h-[400px] lg:mr-16">
            <div inert>
              <DemoSiteView site={site} />
            </div>
          </BrowserFrame>
          <PhoneFrame className="absolute -bottom-8 right-0 hidden h-[360px] w-[180px] sm:block">
            <div inert>
              <DemoSiteView site={site} />
            </div>
          </PhoneFrame>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
          Concept design · fictional business
        </p>
      </div>
    </div>
  );
}
