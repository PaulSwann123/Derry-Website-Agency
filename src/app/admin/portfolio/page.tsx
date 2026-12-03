import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { PageTitle, Panel } from "@/components/app/AppShell";
import { demoSites } from "@/content/portfolio";
import { deletePortfolioItem, savePortfolioItem } from "../actions";

type Item = { id: string; title: string; industry: string | null; summary: string | null; url: string | null; image_url: string | null; published: boolean; sort_order: number };

function Fields({ item }: { item?: Item }) {
  const k = item?.id ?? "new";
  return (
    <>
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label htmlFor={`t-${k}`} className="field-label">Client / project title</label><input id={`t-${k}`} name="title" defaultValue={item?.title} required className="field" /></div>
        <div><label htmlFor={`i-${k}`} className="field-label">Industry</label><input id={`i-${k}`} name="industry" defaultValue={item?.industry ?? ""} className="field" /></div>
        <div><label htmlFor={`u-${k}`} className="field-label">Live URL</label><input id={`u-${k}`} name="url" type="url" defaultValue={item?.url ?? ""} className="field" /></div>
        <div><label htmlFor={`img-${k}`} className="field-label">Screenshot URL</label><input id={`img-${k}`} name="image_url" type="url" defaultValue={item?.image_url ?? ""} className="field" /></div>
        <div className="sm:col-span-2"><label htmlFor={`s-${k}`} className="field-label">Summary</label><textarea id={`s-${k}`} name="summary" rows={2} defaultValue={item?.summary ?? ""} className="field" /></div>
        <div><label htmlFor={`o-${k}`} className="field-label">Sort order</label><input id={`o-${k}`} name="sort_order" type="number" min={0} defaultValue={item?.sort_order ?? 0} className="field" /></div>
        <label className="flex items-center gap-2 self-end pb-3 text-sm"><input type="checkbox" name="published" defaultChecked={item?.published} className="size-4 accent-electric-500" /> Published</label>
      </div>
    </>
  );
}

export default async function AdminPortfolioPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("portfolio_items").select("*").order("sort_order");
  return (
    <>
      <PageTitle title="Portfolio management" intro="Add genuine, completed client projects here (with the client’s permission). They appear on the public portfolio under “Client projects” when published." />
      <Panel title="Concept projects">
        <p className="text-sm text-slate">
          The {demoSites.length} demonstration websites are defined in <code className="rounded bg-paper px-1">src/content/portfolio.ts</code> and are always labelled as concepts.{" "}
          <Link href="/portfolio" className="text-electric-600 underline">View public portfolio</Link>
        </p>
      </Panel>
      <div className="mt-6 grid gap-6">
        <Panel title="Add client project">
          <ActionForm action={savePortfolioItem}><Fields /><div><SubmitButton>Add project</SubmitButton></div></ActionForm>
        </Panel>
        {(data as Item[] | null)?.map((item) => (
          <Panel key={item.id} title={item.title} actions={<form action={deletePortfolioItem}><input type="hidden" name="id" value={item.id} /><button className="text-sm text-red-700 underline">Delete</button></form>}>
            <ActionForm action={savePortfolioItem} resetOnSuccess={false}><Fields item={item} /><div><SubmitButton>Save</SubmitButton></div></ActionForm>
          </Panel>
        ))}
      </div>
    </>
  );
}
