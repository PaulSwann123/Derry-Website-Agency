import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/config";

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  business_name: string | null;
  phone: string | null;
  role: "client" | "admin";
  stripe_customer_id: string | null;
};

/** Returns the signed-in user and profile, or redirects to /login. */
export async function requireUser(next = "/portal") {
  if (!isSupabaseConfigured) redirect("/login?error=not_configured");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();
  return { supabase, user, profile };
}

/**
 * Server-side admin gate. The role is read from the database (profiles.role),
 * which clients cannot change — see the RLS policies and trigger in the migration.
 */
export async function requireAdmin() {
  const ctx = await requireUser("/admin");
  if (ctx.profile?.role !== "admin") redirect("/portal?error=forbidden");
  return ctx;
}
