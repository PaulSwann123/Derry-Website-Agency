"use client";
import { useActionState, type ReactNode } from "react";

export type ActionResult = { ok?: boolean; error?: string; message?: string } | undefined;

/** Wraps a server action with inline success/error feedback. */
export function ActionForm({
  action,
  children,
  className = "grid gap-4",
  resetOnSuccess = true,
}: {
  action: (prev: ActionResult, formData: FormData) => Promise<ActionResult>;
  children: ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction] = useActionState(action, undefined);
  return (
    <form action={formAction} className={className} key={resetOnSuccess && state?.ok ? String(Math.random()) : "form"}>
      {children}
      {state?.error && <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>}
      {state?.message && <p role="status" className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">{state.message}</p>}
    </form>
  );
}
