/**
 * Supabase connection settings. Safe to import anywhere (both values are public).
 * Supabase's newer "publishable" key (sb_publishable_…) is preferred; the legacy
 * "anon" key is still accepted. Both are protected by Row Level Security.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Which external integrations are configured. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);
