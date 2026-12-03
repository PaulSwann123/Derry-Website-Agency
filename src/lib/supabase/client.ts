"use client";
import { createBrowserClient } from "@supabase/ssr";
import { supabasePublishableKey, supabaseUrl } from "@/lib/config";

/** Browser client — uses the public publishable key only. All access is enforced by RLS. */
export function createClient() {
  return createBrowserClient(
    supabaseUrl!,
    supabasePublishableKey!,
  );
}
