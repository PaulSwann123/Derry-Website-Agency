"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/(site)/(auth)/actions";
import { signIn, signUp, requestPasswordReset, updatePassword } from "@/app/(site)/(auth)/actions";

function Status({ state }: { state: AuthState }) {
  if (!state) return null;
  if (state.error) return <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>;
  if (state.message) return <p role="status" className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">{state.message}</p>;
  return null;
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next} />
      <div><label htmlFor="email" className="field-label">Email address</label><input id="email" name="email" type="email" autoComplete="email" required className="field" /></div>
      <div>
        <div className="flex items-center justify-between"><label htmlFor="password" className="field-label">Password</label><Link href="/forgot-password" className="mb-1.5 text-sm text-electric-600 hover:underline">Forgotten password?</Link></div>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      <Status state={state} />
      <button className="btn-primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      <p className="text-sm text-slate">New client? <Link href="/signup" className="text-electric-600 hover:underline">Create an account</Link></p>
    </form>
  );
}

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, undefined);
  if (state?.message) return <Status state={state} />;
  return (
    <form action={action} className="grid gap-4">
      <div><label htmlFor="full_name" className="field-label">Full name</label><input id="full_name" name="full_name" autoComplete="name" required className="field" /></div>
      <div><label htmlFor="business_name" className="field-label">Business name <span className="font-normal text-slate">(optional)</span></label><input id="business_name" name="business_name" autoComplete="organization" className="field" /></div>
      <div><label htmlFor="email" className="field-label">Email address</label><input id="email" name="email" type="email" autoComplete="email" required className="field" /></div>
      <div><label htmlFor="password" className="field-label">Password</label><p id="pw-hint" className="-mt-0.5 mb-1.5 text-xs text-slate">At least 10 characters.</p><input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="pw-hint" className="field" /></div>
      <label className="flex items-start gap-3 text-sm text-slate"><input type="checkbox" name="privacy" required className="mt-0.5 size-4 accent-electric-500" /><span>I have read the <Link href="/privacy-policy" className="text-electric-600 underline">privacy policy</Link> and <Link href="/terms-and-conditions" className="text-electric-600 underline">terms</Link>.</span></label>
      <Status state={state} />
      <button className="btn-primary" disabled={pending}>{pending ? "Creating account…" : "Create account"}</button>
      <p className="text-sm text-slate">Already have an account? <Link href="/login" className="text-electric-600 hover:underline">Sign in</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  return (
    <form action={action} className="grid gap-4">
      <div><label htmlFor="email" className="field-label">Email address</label><input id="email" name="email" type="email" autoComplete="email" required className="field" /></div>
      <Status state={state} />
      <button className="btn-primary" disabled={pending}>{pending ? "Sending…" : "Send reset link"}</button>
    </form>
  );
}

export function UpdatePasswordForm() {
  const [state, action, pending] = useActionState(updatePassword, undefined);
  return (
    <form action={action} className="grid gap-4">
      <div><label htmlFor="password" className="field-label">New password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required className="field" /></div>
      <div><label htmlFor="confirm" className="field-label">Confirm new password</label><input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={10} required className="field" /></div>
      <Status state={state} />
      <button className="btn-primary" disabled={pending}>{pending ? "Saving…" : "Update password"}</button>
    </form>
  );
}
