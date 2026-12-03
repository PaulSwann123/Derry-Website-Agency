import "server-only";
import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/config";

/** Anonymous, cookie-less client for public reads (RLS allows only published content). */
export function createPublicClient() {
  if (!isSupabaseConfigured) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getContentBlock(key: string): Promise<{ title: string | null; body: string } | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data } = await supabase
    .from("content_blocks")
    .select("title, body")
    .eq("key", key)
    .eq("published", true)
    .maybeSingle();
  return data && data.body ? data : null;
}

export type PublicPortfolioItem = {
  id: string;
  title: string;
  industry: string | null;
  summary: string | null;
  url: string | null;
  image_url: string | null;
};

export async function getPublishedPortfolio(): Promise<PublicPortfolioItem[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("portfolio_items")
    .select("id, title, industry, summary, url, image_url")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  return data ?? [];
}
