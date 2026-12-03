import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageTitle, gbp, ukDate } from "@/components/app/AppShell";
import { voidInvoice } from "../actions";

export default async function InvoicesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("invoices").select("*, profiles(id, full_name, business_name)").order("created_at", { ascending: false }).limit(300);
  return (
    <>
      <PageTitle title="Invoice tracking" intro="Development payments and deposits are created from a customer’s page. Hosting invoices are recorded automatically from Stripe." />
      {!data?.length ? <Empty>No invoices yet.</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead><tr className="border-b border-line text-left text-slate"><th className="p-3 font-medium">Description</th><th className="p-3 font-medium">Client</th><th className="p-3 font-medium">Type</th><th className="p-3 font-medium">Amount</th><th className="p-3 font-medium">Date</th><th className="p-3 font-medium">Status</th><th className="p-3"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {data.map((i) => {
                const c = Array.isArray(i.profiles) ? i.profiles[0] : i.profiles;
                return (
                  <tr key={i.id} className="border-b border-line last:border-0">
                    <td className="p-3">{i.description}</td>
                    <td className="p-3">{c ? <Link href={`/admin/customers/${c.id}`} className="text-electric-600 hover:underline">{c.business_name || c.full_name}</Link> : "—"}</td>
                    <td className="p-3 capitalize">{i.kind.replace("_", "-")}</td>
                    <td className="p-3 font-medium">{gbp(i.amount_pence)}</td>
                    <td className="p-3">{ukDate(i.paid_at ?? i.created_at)}</td>
                    <td className="p-3"><Badge value={i.status} /></td>
                    <td className="p-3 text-right">
                      {i.status === "open" && !i.stripe_invoice_id && (
                        <form action={voidInvoice}><input type="hidden" name="id" value={i.id} /><button className="text-xs text-red-700 underline">Void</button></form>
                      )}
                      {i.hosted_invoice_url && <a className="text-xs text-electric-600 underline" href={i.hosted_invoice_url} target="_blank" rel="noopener noreferrer">Stripe</a>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
