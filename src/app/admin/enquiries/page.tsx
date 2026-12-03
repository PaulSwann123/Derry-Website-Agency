import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageTitle } from "@/components/app/AppShell";
import { updateEnquiryStatus } from "../actions";

export default async function EnquiriesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(200);
  return (
    <>
      <PageTitle title="Incoming enquiries" intro="Messages from the website contact form." />
      {!data?.length ? <Empty>No enquiries yet.</Empty> : (
        <ul className="grid gap-3">
          {data.map((e) => (
            <li key={e.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{e.subject}</p>
                  <p className="text-sm text-slate">
                    {e.name} · <a className="text-electric-600 underline" href={`mailto:${e.email}`}>{e.email}</a>
                    {e.phone && <> · <a className="underline" href={`tel:${e.phone}`}>{e.phone}</a></>} · {new Date(e.created_at).toLocaleString("en-GB")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge value={e.status} />
                  <form action={updateEnquiryStatus} className="flex gap-1">
                    <input type="hidden" name="id" value={e.id} />
                    <label htmlFor={`s-${e.id}`} className="sr-only">Status</label>
                    <select id={`s-${e.id}`} name="status" defaultValue={e.status} className="field py-1 text-xs"><option value="new">New</option><option value="in_progress">In progress</option><option value="closed">Closed</option></select>
                    <button className="btn-outline px-2.5 py-1 text-xs">Update</button>
                  </form>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm">{e.message}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
