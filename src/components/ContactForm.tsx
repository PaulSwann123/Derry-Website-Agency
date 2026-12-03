"use client";
import Link from "next/link";
import { useState } from "react";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { Field, FormStatus, Honeypot, describedBy } from "./forms";

const empty = { name: "", email: "", phone: "", subject: "", message: "", privacy: false, company_website: "" };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [pending, setPending] = useState(false);
  const set = (k: keyof typeof empty, v: string | boolean) => setValues((s) => ({ ...s, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ type: "error", message: data.message ?? "Sorry, your message could not be sent. Please try again." });
        return;
      }
      setValues(empty);
      setStatus({ type: "success", message: "Thank you — your message has been received. We’ll reply by email." });
    } catch {
      setStatus({ type: "error", message: "Network error — please check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Your name" required error={errors.name}>
          <input id="c-name" className="field" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={describedBy("c-name", errors.name)} />
        </Field>
        <Field id="c-email" label="Email address" required error={errors.email}>
          <input id="c-email" type="email" className="field" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={describedBy("c-email", errors.email)} />
        </Field>
        <Field id="c-phone" label="Telephone" error={errors.phone}>
          <input id="c-phone" type="tel" className="field" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={describedBy("c-phone", errors.phone)} />
        </Field>
        <Field id="c-subject" label="Subject" required error={errors.subject}>
          <input id="c-subject" className="field" value={values.subject} onChange={(e) => set("subject", e.target.value)} aria-invalid={!!errors.subject} aria-describedby={describedBy("c-subject", errors.subject)} />
        </Field>
      </div>
      <Field id="c-message" label="Message" required error={errors.message}>
        <textarea id="c-message" rows={6} className="field" value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={describedBy("c-message", errors.message)} />
      </Field>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-0.5 size-4 accent-electric-500" checked={values.privacy} onChange={(e) => set("privacy", e.target.checked)} aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "c-privacy-error" : undefined} />
          <span className="text-slate">
            I have read the <Link href="/privacy-policy" className="text-electric-600 underline underline-offset-2">privacy policy</Link> and agree to Derry Website Agency using my details to respond to this enquiry.
          </span>
        </label>
        {errors.privacy && <p id="c-privacy-error" className="field-error" role="alert">{errors.privacy}</p>}
      </div>
      <Honeypot value={values.company_website} onChange={(v) => set("company_website", v)} />
      <FormStatus status={status} />
      <div>
        <button type="submit" className="btn-primary" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
      </div>
    </form>
  );
}
