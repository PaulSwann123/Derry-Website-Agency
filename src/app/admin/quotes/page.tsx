import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { Badge, Empty, PageTitle, ukDate } from "@/components/app/AppShell";
import { formatGBP } from "@/content/pricing";
import { updateQuote } from "../actions";

export default async function QuotesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { supabase } = await requireAdmin();
  let q = supabase.from("quote_requests").select("*").order("created_at", { ascending: false }).limit(200);
  if (status) q = q.eq("status", status);
  const { data } = await q;
  const filters = ["", "new", "contacted", "quoted", "accepted", "declined"];
  return (
    <>
      <PageTitle title="Quotation management" intro="Requests from the multi-step quote form." />
      <nav aria-label="Filter by status" className="mb-5 flex flex-wrap gap-2 text-sm">
        {filters.map((f) => (
          <a key={f} href={f ? `?status=${f}` : "?"} aria-current={(status ?? "") === f ? "page" : undefined} className="rounded-full border border-line px-3 py-1 capitalize aria-[current=page]:border-ink aria-[current=page]:bg-white">{f || "All"}</a>
        ))}
      </nav>
      {!data?.length ? <Empty>No quotation requests.</Empty> : (
        <ul className="grid gap-3">
          {data.map((r) => (
            <li key={r.id} className="card">
              <details>
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="font-mono text-xs text-slate">{r.reference}</span>
                    <span className="block font-semibold">{r.business_name} <span className="font-normal text-slate">— {r.full_name}</span></span>
                    <span className="text-sm text-slate">{r.dev_package} · hosting: {r.hosting_package} · {ukDate(r.created_at)}</span>
                  </span>
                  <span className="flex items-center gap-3 text-sm">
                    <span>{r.est_one_time_gbp ? `${formatGBP(r.est_one_time_gbp)} one-time` : "Bespoke"}{r.est_monthly_gbp ? ` + ${formatGBP(Number(r.est_monthly_gbp), { pence: true })}/mo` : ""}</span>
                    <Badge value={r.status} />
                  </span>
                </summary>
                <div className="grid gap-6 border-t border-line p-5 lg:grid-cols-2">
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Email", <a key="e" className="text-electric-600 underline" href={`mailto:${r.email}`}>{r.email}</a>],
                      ["Telephone", r.phone],
                      ["Industry", r.industry],
                      ["Existing site", r.existing_url ? <a key="u" className="underline" href={r.existing_url} target="_blank" rel="noopener noreferrer">{r.existing_url}</a> : "—"],
                      ["Website type", r.website_type],
                      ["Pages", r.pages],
                      ["Budget", r.budget],
                      ["Launch date", ukDate(r.launch_date)],
                      ["Features", (r.features ?? []).join(", ") || "—"],
                    ].map(([k, v]) => (
                      <div key={String(k)} className={k === "Features" ? "col-span-2" : ""}><dt className="text-slate">{k}</dt><dd className="break-words">{v}</dd></div>
                    ))}
                    {r.additional_info && <div className="col-span-2"><dt className="text-slate">Additional information</dt><dd className="whitespace-pre-line">{r.additional_info}</dd></div>}
                  </dl>
                  <ActionForm action={updateQuote} resetOnSuccess={false}>
                    <input type="hidden" name="id" value={r.id} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className="field-label" htmlFor={`st-${r.id}`}>Status</label>
                        <select id={`st-${r.id}`} name="status" defaultValue={r.status} className="field">{filters.slice(1).map((f) => <option key={f} value={f} className="capitalize">{f}</option>)}</select></div>
                      <div><label className="field-label" htmlFor={`amt-${r.id}`}>Quoted amount (£)</label>
                        <input id={`amt-${r.id}`} name="quoted_amount_gbp" type="number" step="0.01" min="0" defaultValue={r.quoted_amount_gbp ?? ""} className="field" /></div>
                    </div>
                    <div><label className="field-label" htmlFor={`n-${r.id}`}>Internal notes</label><textarea id={`n-${r.id}`} name="admin_notes" rows={4} defaultValue={r.admin_notes ?? ""} className="field" /></div>
                    <div><SubmitButton>Save</SubmitButton></div>
                  </ActionForm>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
