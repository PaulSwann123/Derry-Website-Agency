import { getContentBlock } from "@/lib/supabase/public";

/** Site-wide notice, edited from Admin → Content (key: "announcement"). Hidden when empty. */
export async function AnnouncementBar() {
  const block = await getContentBlock("announcement").catch(() => null);
  if (!block) return null;
  return (
    <div className="bg-navy-900 text-white">
      <p className="container-x py-2.5 text-center text-sm">
        {block.title && <strong className="mr-2 font-semibold">{block.title}</strong>}
        <span className="text-white/80">{block.body}</span>
      </p>
    </div>
  );
}
