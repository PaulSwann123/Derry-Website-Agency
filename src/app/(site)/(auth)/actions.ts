"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/config";
import { site } from "@/content/site";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export type AuthState = { error?: string; message?: string } | undefined;

const NOT_CONFIGURED = "Client accounts are not available yet: authentication has not been configured on this website.";

/** Only allow same-site relative redirects. */
function safeNext(value: FormDataEntryValue | null, fallback = "/portal") {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : fallback;
}

async function limited(action: string) {
  const ip = clientIp(await headers());
  return !rateLimit(`${action}:${ip}`, 10, 10 * 60 * 1000);
}

const credentials = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export async function signIn(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };
  if (await limited("signin")) return { error: "Too many attempts. Please wait a few minutes and try again." };
  const parsed = credentials.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "Incorrect email or password, or your email address has not been confirmed yet." };
  redirect(safeNext(formData.get("next")));
}

const signupSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(120),
  business_name: z.string().trim().max(160).optional(),
  email: z.email("Enter a valid email address"),
  password: z.string().min(10, "Use at least 10 characters for your password").max(128),
  privacy: z.literal("on", { error: "Please acknowledge the privacy policy" }),
});

export async function signUp(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };
  if (await limited("signup")) return { error: "Too many attempts. Please wait a few minutes and try again." };
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${site.url}/auth/callback?next=/portal`,
      // Only non-privileged metadata. The role is always 'client' — set by the database trigger.
      data: { full_name: parsed.data.full_name, business_name: parsed.data.business_name ?? "" },
    },
  });
  if (error) return { error: error.message };
  return { message: "Check your email — we’ve sent a link to confirm your account." };
}

export async function requestPasswordReset(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };
  if (await limited("reset")) return { error: "Too many attempts. Please wait a few minutes and try again." };
  const email = z.email().safeParse(formData.get("email"));
  if (!email.success) return { error: "Enter a valid email address" };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${site.url}/auth/callback?next=/update-password` });
  // Same response whether or not the account exists (prevents account enumeration).
  return { message: "If an account exists for that email, a password reset link is on its way." };
}

export async function updatePassword(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };
  const pw = z.string().min(10, "Use at least 10 characters").max(128).safeParse(formData.get("password"));
  if (!pw.success) return { error: pw.error.issues[0].message };
  if (pw.data !== formData.get("confirm")) return { error: "The passwords do not match" };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Your reset link has expired. Please request a new one." };
  const { error } = await supabase.auth.updateUser({ password: pw.data });
  if (error) return { error: error.message };
  redirect("/portal?updated=password");
}
