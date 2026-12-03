import { saveContentBlock } from "../actions";
import { requireAdmin } from "@/lib/auth";
import { ActionForm } from "@/components/app/ActionForm";
import { SubmitButton } from "@/components/app/SubmitButton";
import { PageTitle, Panel } from "@/components/app/AppShell";

const blocks = [
  { key: "announcement", label: "Site-wide announcement bar", help: "Shown at the top of every public page when published. Keep it short." },
  { key: "about_story", label: "About page — our story", help: "Replaces the default About text when published. Separate paragraphs with a blank line." },
];

export default async function ContentPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("content_blocks").select("*");
  const byKey = new Map((data ?? []).map((b) => [b.key, b]));
  return (
    <>
      <PageTitle title="Website content" intro="Edit live website text without redeploying. Prices, packages, services and FAQs are edited in src/content/*.ts (see README)." />
      <div className="grid gap-6">
        {blocks.map((b) => {
          const cur = byKey.get(b.key);
          return (
            <Panel key={b.key} title={b.label}>
              <p className="mb-4 text-sm text-slate">{b.help}</p>
              <ActionForm action={saveContentBlock} resetOnSuccess={false}>
                <input type="hidden" name="key" value={b.key} />
                <div><label htmlFor={`t-${b.key}`} className="field-label">Heading <span className="font-normal text-slate">(optional)</span></label><input id={`t-${b.key}`} name="title" defaultValue={cur?.title ?? ""} className="field" /></div>
                <div><label htmlFor={`b-${b.key}`} className="field-label">Text</label><textarea id={`b-${b.key}`} name="body" rows={b.key === "announcement" ? 2 : 8} defaultValue={cur?.body ?? ""} className="field" /></div>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={cur?.published} className="size-4 accent-electric-500" /> Published</label>
                <div><SubmitButton>Save</SubmitButton></div>
              </ActionForm>
            </Panel>
          );
        })}
      </div>
    </>
  );
}
