import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Service-role client. BYPASSES Row Level Security.
 * Only use in trusted server code that has already validated input or
 * verified a signature (public form endpoints, Stripe webhooks,
 * admin actions after requireAdmin()).
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = secretKey();
  if (!url || !key) throw new Error("Supabase service role is not configured");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Supabase secret key (sb_secret_…), or the legacy service_role key. */
function secretKey() {
  return process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
}

export const isServiceRoleConfigured = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && secretKey());
