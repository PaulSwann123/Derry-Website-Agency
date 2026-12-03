import Link from "next/link";
import { formatGBP } from "@/content/pricing";
import { hostingComparison, hostingNotes, hostingPlans } from "@/content/hosting";
import { Check, Dash } from "./Icons";

export function HostingCards({ headingLevel = "h3", showSubscribe = false }: { headingLevel?: "h2" | "h3"; showSubscribe?: boolean }) {
  const H = headingLevel;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {hostingPlans.map((plan) => (
        <article
          key={plan.id}
          className={`relative flex flex-col rounded-xl border p-7 ${plan.popular ? "border-electric-500 ring-1 ring-electric-500" : "border-line"} bg-white`}
        >
          {plan.popular && (
            <p className="absolute -top-3 left-7 rounded-full bg-electric-500 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white">
              Most Popular
            </p>
          )}
          <H className="text-lg font-semibold">{plan.name}</H>
          <p className="mt-1 text-sm text-slate">{plan.summary}</p>
          <p className="mt-6 flex items-baseline gap-1">
            <span className="text-4xl font-semibold tracking-tight">{formatGBP(plan.monthlyPrice, { pence: true })}</span>
            <span className="text-sm text-slate">/month</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-electric-600">Monthly rolling · optional</p>
          <ul className="mt-6 flex-1 space-y-2.5 text-sm">
            {plan.inherits && (
              <li className="flex gap-2.5 font-medium">
                <Check className="mt-0.5 size-4 shrink-0 text-electric-500" />
                <span>{plan.inherits}</span>
              </li>
            )}
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-electric-500" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-2">
            <Link
              href={`/request-a-quote?hosting=${plan.id}`}
              className={plan.popular ? "btn-primary" : "btn-dark"}
              aria-label={`Select ${plan.name}`}
            >
              Select {plan.name.replace(" Hosting", "")}
            </Link>
            {showSubscribe && (
              <Link
                href={`/portal/billing?plan=${plan.id}`}
                className="btn text-sm text-electric-600 hover:underline"
                aria-label={`Existing clients: subscribe to ${plan.name} in the client portal`}
              >
                Existing client? Subscribe in the portal
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function HostingNotes() {
  return (
    <ul className="mt-6 space-y-1.5 text-sm text-slate">
      {hostingNotes.map((n) => (
        <li key={n} className="flex gap-2">
          <span aria-hidden="true" className="text-electric-500">—</span>
          {n}
        </li>
      ))}
    </ul>
  );
}

export function HostingComparison() {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <caption className="sr-only">Comparison of hosting packages</caption>
        <thead>
          <tr className="bg-paper">
            <th scope="col" className="px-5 py-4 text-left font-semibold">Feature</th>
            {hostingPlans.map((p) => (
              <th key={p.id} scope="col" className="px-5 py-4 text-left font-semibold">
                {p.name}
                <span className="block font-normal text-slate">{formatGBP(p.monthlyPrice, { pence: true })}/month</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hostingComparison.map((row) => (
            <tr key={row.feature} className="border-t border-line">
              <th scope="row" className="px-5 py-3.5 text-left font-medium">{row.feature}</th>
              {row.values.map((v, i) => (
                <td key={i} className="px-5 py-3.5">
                  {v === true ? (
                    <>
                      <Check className="size-4 text-electric-500" />
                      <span className="sr-only">Included</span>
                    </>
                  ) : v === false ? (
                    <>
                      <Dash className="size-4 text-slate/40" />
                      <span className="sr-only">Not included</span>
                    </>
                  ) : (
                    <span>{v}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line bg-paper">
            <td className="px-5 py-4" />
            {hostingPlans.map((p) => (
              <td key={p.id} className="px-5 py-4">
                <Link href={`/request-a-quote?hosting=${p.id}`} className={p.popular ? "btn-primary py-2" : "btn-outline py-2"}>
                  Select {p.name.replace(" Hosting", "")}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
