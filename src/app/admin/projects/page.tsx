import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageTitle, ukDate } from "@/components/app/AppShell";

export default async function ProjectsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("projects")
    .select("id, name, status, progress, target_launch_date, profiles(full_name, business_name)")
    .order("updated_at", { ascending: false });
  return (
    <>
      <PageTitle title="Website projects" intro="Create projects from a customer’s page." actions={<Link href="/admin/customers" className="btn-dark">Choose customer</Link>} />
      {!data?.length ? <Empty>No projects yet.</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="border-b border-line text-left text-slate"><th className="p-3 font-medium">Project</th><th className="p-3 font-medium">Client</th><th className="p-3 font-medium">Progress</th><th className="p-3 font-medium">Target launch</th><th className="p-3 font-medium">Status</th></tr></thead>
            <tbody>
              {data.map((p) => {
                const client = Array.isArray(p.profiles) ? p.profiles[0] : p.profiles;
                return (
                  <tr key={p.id} className="border-b border-line last:border-0">
                    <td className="p-3"><Link href={`/admin/projects/${p.id}`} className="font-medium text-electric-600 hover:underline">{p.name}</Link></td>
                    <td className="p-3">{client?.business_name || client?.full_name || "—"}</td>
                    <td className="p-3">{p.progress}%</td>
                    <td className="p-3">{ukDate(p.target_launch_date)}</td>
                    <td className="p-3"><Badge value={p.status} /></td>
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
