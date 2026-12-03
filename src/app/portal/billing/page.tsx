import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { isStripeConfigured } from "@/lib/stripe";
import { Badge, Empty, Notice, PageTitle, Panel, gbp, ukDate } from "@/components/app/AppShell";
import { getHostingPlan, hostingNotes, hostingPlans } from "@/content/hosting";
import { formatGBP } from "@/content/pricing";

const errors: Record<string, string> = {
  not_configured: "Billing is not available yet: the client portal database has not been configured.",
  payments_not_configured: "Online payments are not available yet: Stripe has not been configured on this website.",
  plan_not_configured: "That hosting plan is not yet available for online sign-up. Please contact us.",
  already_subscribed: "You already have an active hosting subscription. Use “Manage subscription” to change plan.",
  invoice_unavailable: "That invoice is not available for payment.",
  invalid_request: "Invalid request. Please try again.",
  checkout_failed: "We couldn’t start the payment. Please try again or contact us.",
  portal_failed: "We couldn’t open the billing portal. Please try again.",
};

export default async function BillingPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireUser("/portal/billing");
  const [{ data: invoices }, { data: subs }] = await Promise.all([
    supabase.from("invoices").select("*").order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*").order("created_at", { ascending: false }),
  ]);
  const activeSub = subs?.find((s) => ["active", "trialing", "past_due", "incomplete"].includes(s.status));
  const stripeReady = isStripeConfigured();
  const highlighted = sp.plan;

  return (
    <>
      <PageTitle title="Invoices & hosting" intro="Pay invoices, view receipts and manage your hosting subscription." />
      {sp.error && <Notice type="error">{errors[sp.error] ?? "Something went wrong."}</Notice>}
      {sp.paid && <Notice type="success">Thank you — your payment is being confirmed by Stripe. The invoice will show as paid once confirmation is received.</Notice>}
      {sp.subscribed && <Notice type="success">Thank you — your subscription is being confirmed by Stripe and will appear here shortly.</Notice>}
      {sp.cancelled && <Notice>Payment cancelled. You have not been charged.</Notice>}
      {!stripeReady && <Notice>Online payments are not available yet because Stripe has not been configured.</Notice>}

      <Panel
        title="Hosting subscription"
        actions={
          activeSub || invoices?.some((i) => i.stripe_invoice_id) ? (
            <form action="/api/stripe/portal" method="post"><button className="btn-outline py-2" disabled={!stripeReady}>Manage subscription & billing</button></form>
          ) : null
        }
      >
        {activeSub ? (
          <dl className="grid gap-4 text-sm sm:grid-cols-4">
            <div><dt className="text-slate">Plan</dt><dd className="font-medium">{getHostingPlan(activeSub.plan)?.name ?? "Hosting"}</dd></div>
            <div><dt className="text-slate">Status</dt><dd><Badge value={activeSub.status} /></dd></div>
            <div><dt className="text-slate">Monthly</dt><dd className="font-medium">{gbp(activeSub.unit_amount_pence)}</dd></div>
            <div><dt className="text-slate">{activeSub.cancel_at_period_end ? "Ends on" : "Renews on"}</dt><dd className="font-medium">{ukDate(activeSub.current_period_end)}</dd></div>
            <p className="text-slate sm:col-span-4">Upgrade, downgrade, update your card or cancel through the secure Stripe billing portal.</p>
          </dl>
        ) : (
          <>
            <p className="mb-5 text-sm text-slate">You don’t have a hosting subscription. Choose a monthly plan below — billed automatically, cancel any time.</p>
            <div className="grid gap-3 md:grid-cols-3">
              {hostingPlans.map((p) => (
                <form key={p.id} action="/api/stripe/checkout" method="post" className={`rounded-lg border p-5 ${highlighted === p.id ? "border-electric-500 ring-1 ring-electric-500" : "border-line"}`}>
                  <input type="hidden" name="kind" value="subscription" />
                  <input type="hidden" name="plan" value={p.id} />
                  <p className="font-semibold">{p.name}{p.popular && <span className="ml-2 rounded bg-electric-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-electric-600">Most Popular</span>}</p>
                  <p className="mt-1 text-xl font-semibold">{formatGBP(p.monthlyPrice, { pence: true })}<span className="text-sm font-normal text-slate">/month</span></p>
                  <button className="btn-primary mt-4 w-full py-2" disabled={!stripeReady}>Subscribe</button>
                </form>
              ))}
            </div>
            <ul className="mt-4 space-y-1 text-xs text-slate">{hostingNotes.map((n) => <li key={n}>{n}</li>)}</ul>
            <p className="mt-2 text-xs text-slate"><Link href="/website-hosting" className="underline">Compare plans</Link></p>
          </>
        )}
      </Panel>

      <div className="mt-6">
        <Panel title="Invoices">
          {invoices && invoices.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead><tr className="border-b border-line text-left text-slate"><th className="py-2 pr-4 font-medium">Description</th><th className="py-2 pr-4 font-medium">Type</th><th className="py-2 pr-4 font-medium">Amount</th><th className="py-2 pr-4 font-medium">Status</th><th className="py-2 font-medium"><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="border-b border-line last:border-0">
                      <td className="py-3 pr-4"><p className="font-medium">{inv.description}</p><p className="text-xs text-slate">{inv.paid_at ? `Paid ${ukDate(inv.paid_at)}` : inv.due_date ? `Due ${ukDate(inv.due_date)}` : ukDate(inv.created_at)}</p></td>
                      <td className="py-3 pr-4 capitalize">{inv.kind.replace("_", "-")}</td>
                      <td className="py-3 pr-4 font-medium">{gbp(inv.amount_pence)}</td>
                      <td className="py-3 pr-4"><Badge value={inv.status} /></td>
                      <td className="py-3 text-right">
                        {inv.status === "open" && inv.kind !== "subscription" ? (
                          <form action="/api/stripe/checkout" method="post">
                            <input type="hidden" name="kind" value="invoice" />
                            <input type="hidden" name="invoiceId" value={inv.id} />
                            <button className="btn-primary px-3 py-1.5" disabled={!stripeReady}>Pay now</button>
                          </form>
                        ) : inv.hosted_invoice_url ? (
                          <a href={inv.hosted_invoice_url} target="_blank" rel="noopener noreferrer" className="text-electric-600 underline">View invoice</a>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <Empty>No invoices yet.</Empty>}
          <p className="mt-4 text-xs text-slate">Payments are processed securely by Stripe. We never see or store your card details.</p>
        </Panel>
      </div>
    </>
  );
}
