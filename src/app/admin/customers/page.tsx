import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageTitle, ukDate } from "@/components/app/AppShell";

export default async function CustomersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const { supabase } = await requireAdmin();
  let query = supabase.from("profiles").select("id, email, full_name, business_name, role, created_at").order("created_at", { ascending: false }).limit(300);
  if (q) {
    const safe = q.replace(/[%,()]/g, "").slice(0, 80);
    query = query.or(`email.ilike.%${safe}%,full_name.ilike.%${safe}%,business_name.ilike.%${safe}%`);
  }
  const { data } = await query;
  return (
    <>
      <PageTitle title="Customers" intro="Clients appear here once they create a portal account." />
      <form className="mb-5 flex max-w-md gap-2" role="search">
        <label htmlFor="q" className="sr-only">Search customers</label>
        <input id="q" name="q" defaultValue={q} placeholder="Search name, business or email" className="field" />
        <button className="btn-dark">Search</button>
      </form>
      {!data?.length ? <Empty>No customers found.</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead><tr className="border-b border-line text-left text-slate"><th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Business</th><th className="p-3 font-medium">Email</th><th className="p-3 font-medium">Joined</th><th className="p-3 font-medium">Role</th></tr></thead>
            <tbody>
              {data.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="p-3"><Link href={`/admin/customers/${c.id}`} className="font-medium text-electric-600 hover:underline">{c.full_name || "—"}</Link></td>
                  <td className="p-3">{c.business_name || "—"}</td>
                  <td className="p-3">{c.email}</td>
                  <td className="p-3">{ukDate(c.created_at)}</td>
                  <td className="p-3"><Badge value={c.role} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
