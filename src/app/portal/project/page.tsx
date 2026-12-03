import { requireUser } from "@/lib/auth";
import { Badge, Empty, PageTitle, Panel, ukDate } from "@/components/app/AppShell";
import { Check } from "@/components/Icons";

const stages = [
  ["consultation", "Free consultation"],
  ["requirements", "Requirements & quotation"],
  ["design", "Website design"],
  ["development", "Website development"],
  ["review", "Review & revisions"],
  ["launched", "Launch"],
] as const;

export default async function ProjectPage() {
  const { supabase } = await requireUser("/portal/project");
  const { data: projects } = await supabase
    .from("projects")
    .select("*, project_updates(id, message, created_at)")
    .order("created_at", { ascending: false });

  return (
    <>
      <PageTitle title="Project progress" intro="Follow each stage of your website build." />
      {!projects || projects.length === 0 ? (
        <Empty>You don’t have an active project yet.</Empty>
      ) : (
        <div className="grid gap-6">
          {projects.map((p) => {
            const current = stages.findIndex(([k]) => k === p.status);
            const updates = [...(p.project_updates ?? [])].sort((a, b) => b.created_at.localeCompare(a.created_at));
            return (
              <Panel key={p.id} title={p.name} actions={<Badge value={p.status} />}>
                <dl className="mb-6 grid gap-4 text-sm sm:grid-cols-4">
                  <div><dt className="text-slate">Package</dt><dd className="font-medium">{p.package ?? "—"}</dd></div>
                  <div><dt className="text-slate">Started</dt><dd className="font-medium">{ukDate(p.start_date)}</dd></div>
                  <div><dt className="text-slate">Target launch</dt><dd className="font-medium">{ukDate(p.target_launch_date)}</dd></div>
                  <div><dt className="text-slate">Progress</dt><dd className="font-medium">{p.progress}%</dd></div>
                </dl>
                <div className="h-2 rounded-full bg-line" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Project progress">
                  <div className="h-2 rounded-full bg-electric-500" style={{ width: `${p.progress}%` }} />
                </div>
                <ol className="mt-6 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {stages.map(([key, label], i) => {
                    const done = current > i || p.status === "launched";
                    const now = current === i && p.status !== "launched";
                    return (
                      <li key={key} aria-current={now ? "step" : undefined} className={`rounded-md border px-3 py-2.5 text-xs ${now ? "border-electric-500 bg-electric-50 font-semibold" : done ? "border-line bg-white" : "border-dashed border-line text-slate"}`}>
                        <span className="flex items-center gap-1.5">{done && <Check className="size-3.5 text-electric-500" />}{i + 1}. {label}</span>
                        <span className="sr-only">{done ? " (complete)" : now ? " (current stage)" : " (upcoming)"}</span>
                      </li>
                    );
                  })}
                </ol>
                {(p.preview_url || p.live_url) && (
                  <p className="mt-6 flex flex-wrap gap-4 text-sm">
                    {p.preview_url && <a className="text-electric-600 underline" href={p.preview_url} target="_blank" rel="noopener noreferrer">Preview website</a>}
                    {p.live_url && <a className="text-electric-600 underline" href={p.live_url} target="_blank" rel="noopener noreferrer">Live website</a>}
                  </p>
                )}
                {p.client_notes && <p className="mt-6 whitespace-pre-line rounded-md bg-paper p-4 text-sm">{p.client_notes}</p>}
                <h3 className="mt-8 text-sm font-semibold">Updates</h3>
                {updates.length ? (
                  <ul className="mt-3 space-y-3 border-l border-line pl-4">
                    {updates.map((u) => (
                      <li key={u.id} className="text-sm"><p className="text-xs text-slate">{ukDate(u.created_at)}</p><p className="mt-0.5 whitespace-pre-line">{u.message}</p></li>
                    ))}
                  </ul>
                ) : <p className="mt-2 text-sm text-slate">No updates posted yet.</p>}
              </Panel>
            );
          })}
        </div>
      )}
    </>
  );
}
