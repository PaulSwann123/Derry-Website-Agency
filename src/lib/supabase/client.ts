"use client";
import { createBrowserClient } from "@supabase/ssr";

/** Browser client — uses the public anon key only. All access is enforced by RLS. */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
