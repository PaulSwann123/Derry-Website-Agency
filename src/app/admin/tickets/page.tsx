import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageTitle, ukDate } from "@/components/app/AppShell";

export default async function AdminTicketsPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams;
  const { supabase } = await requireAdmin();
  let q = supabase.from("tickets").select("*, profiles(full_name, business_name)").order("updated_at", { ascending: false }).limit(300);
  if (!all) q = q.not("status", "in", "(resolved,closed)");
  const { data } = await q;
  return (
    <>
      <PageTitle title="Support tickets" actions={<Link href={all ? "?" : "?all=1"} className="btn-outline py-2">{all ? "Show open only" : "Show all"}</Link>} />
      {!data?.length ? <Empty>No tickets.</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="border-b border-line text-left text-slate"><th className="p-3 font-medium">Subject</th><th className="p-3 font-medium">Client</th><th className="p-3 font-medium">Priority</th><th className="p-3 font-medium">Updated</th><th className="p-3 font-medium">Status</th></tr></thead>
            <tbody>
              {data.map((t) => {
                const c = Array.isArray(t.profiles) ? t.profiles[0] : t.profiles;
                return (
                  <tr key={t.id} className="border-b border-line last:border-0">
                    <td className="p-3"><Link href={`/admin/tickets/${t.id}`} className="font-medium text-electric-600 hover:underline">{t.subject}</Link><span className="block text-xs capitalize text-slate">{t.category}</span></td>
                    <td className="p-3">{c?.business_name || c?.full_name || "—"}</td>
                    <td className="p-3"><Badge value={t.priority} /></td>
                    <td className="p-3">{ukDate(t.updated_at)}</td>
                    <td className="p-3"><Badge value={t.status} /></td>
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
