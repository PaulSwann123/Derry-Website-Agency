"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { devPackages, formatGBP, getDevPackage } from "@/content/pricing";
import { getHostingPlan, hostingPlans } from "@/content/hosting";
import {
  budgets,
  featureOptions,
  fieldErrors,
  pageRanges,
  quoteSchema,
  websiteTypes,
} from "@/lib/validation";
import { Field, FormStatus, Honeypot, describedBy } from "./forms";
import { Check } from "./Icons";

type Values = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  industry: string;
  existingUrl: string;
  websiteType: string;
  pages: string;
  features: string[];
  launchDate: string;
  devPackage: string;
  hostingPackage: string;
  budget: string;
  additionalInfo: string;
  privacy: boolean;
  company_website: string;
};

const steps = [
  { title: "Your details", fields: ["fullName", "businessName", "email", "phone", "industry", "existingUrl"] },
  { title: "Your website", fields: ["websiteType", "pages", "features", "launchDate"] },
  { title: "Packages & budget", fields: ["devPackage", "hostingPackage", "budget"] },
  { title: "Review & send", fields: ["additionalInfo", "privacy"] },
] as const;

const PAGE_MIN: Record<string, number> = { "1–3": 1, "4–7": 4, "8–12": 8, "13+": 13 };

/** Suggest a package from page count / features. Uses only published package data. */
function recommend(pages: string, features: string[]) {
  if (features.includes("Online shop")) return getDevPackage("ecommerce");
  if (features.includes("Customer accounts")) return getDevPackage("custom");
  const min = PAGE_MIN[pages];
  if (!min) return undefined;
  return devPackages.find((p) => p.maxPages !== null && p.maxPages >= min) ?? getDevPackage("custom");
}

export function QuoteForm({ initialPackage, initialHosting }: { initialPackage?: string; initialHosting?: string }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    industry: "",
    existingUrl: "",
    websiteType: "",
    pages: "",
    features: [],
    launchDate: "",
    devPackage: getDevPackage(initialPackage) ? initialPackage! : "",
    hostingPackage: getHostingPlan(initialHosting) ? initialHosting! : "",
    budget: "",
    additionalInfo: "",
    privacy: false,
    company_website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((s) => ({ ...s, [k]: v }));
  const toggleFeature = (f: string) =>
    set("features", values.features.includes(f) ? values.features.filter((x) => x !== f) : [...values.features, f]);

  const estimate = useMemo(() => {
    const chosen = getDevPackage(values.devPackage);
    const suggested = recommend(values.pages, values.features);
    const pkg = chosen ?? (values.devPackage === "unsure" ? suggested : undefined);
    const hosting = getHostingPlan(values.hostingPackage);
    const min = PAGE_MIN[values.pages];
    const exceeds = chosen && chosen.maxPages !== null && min && min > chosen.maxPages;
    return { pkg, chosen, suggested, hosting, exceeds };
  }, [values.devPackage, values.pages, values.features, values.hostingPackage]);

  function validateStep(i: number) {
    const keys = steps[i].fields;
    const shape = Object.fromEntries(keys.map((k) => [k, true])) as Record<string, true>;
    const parsed = quoteSchema.pick(shape as never).safeParse(values);
    if (parsed.success) {
      setErrors({});
      return true;
    }
    setErrors(fieldErrors(parsed.error));
    return false;
  }

  function go(next: number) {
    if (next > step && !validateStep(step)) return;
    setStep(next);
    setStatus(null);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < steps.length - 1) return go(step + 1);
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const firstBad = steps.findIndex((s) => s.fields.some((f) => errs[f]));
      if (firstBad >= 0 && firstBad !== step) setStep(firstBad);
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ type: "error", message: data.message ?? "Sorry, your request could not be sent. Please try again." });
        return;
      }
      setDone(data.reference ?? "");
    } catch {
      setStatus({ type: "error", message: "Network error — please check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  if (done !== null) {
    return (
      <div className="card p-8 sm:p-10" role="status">
        <p className="eyebrow">Request received</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">Thank you, {values.fullName.split(" ")[0]}.</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-slate">
          Your quotation request has been received{done ? <> (reference <span className="font-mono text-ink">{done}</span>)</> : null}. We’ll review your requirements and reply by email with a written quotation or a few follow-up questions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/portfolio" className="btn-outline">Browse concept designs</Link>
          <Link href="/" className="btn-dark">Back to home</Link>
        </div>
      </div>
    );
  }

  const radioCard =
    "relative flex cursor-pointer flex-col rounded-lg border border-line bg-white p-4 text-sm transition-colors hover:border-ink has-[:checked]:border-electric-500 has-[:checked]:ring-1 has-[:checked]:ring-electric-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric-500";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
      <form onSubmit={submit} noValidate className="card relative p-6 sm:p-8" aria-label="Request a quote">
        {/* Progress */}
        <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Form progress">
          {steps.map((s, i) => (
            <li key={s.title} aria-current={i === step ? "step" : undefined}>
              <span className={`block h-1 rounded-full ${i <= step ? "bg-electric-500" : "bg-line"}`} />
              <span className={`mt-2 hidden text-xs sm:block ${i === step ? "font-semibold text-ink" : "text-slate"}`}>
                {i + 1}. {s.title}
              </span>
            </li>
          ))}
        </ol>
        <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight focus:outline-none">
          <span className="sr-only">Step {step + 1} of {steps.length}: </span>
          {steps[step].title}
        </h2>

        <div className="mt-6 grid gap-5">
          {step === 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="q-fullName" label="Full name" required error={errors.fullName}>
                <input id="q-fullName" className="field" autoComplete="name" value={values.fullName} onChange={(e) => set("fullName", e.target.value)} aria-invalid={!!errors.fullName} aria-describedby={describedBy("q-fullName", errors.fullName)} />
              </Field>
              <Field id="q-businessName" label="Business name" required error={errors.businessName}>
                <input id="q-businessName" className="field" autoComplete="organization" value={values.businessName} onChange={(e) => set("businessName", e.target.value)} aria-invalid={!!errors.businessName} aria-describedby={describedBy("q-businessName", errors.businessName)} />
              </Field>
              <Field id="q-email" label="Email address" required error={errors.email}>
                <input id="q-email" type="email" className="field" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={describedBy("q-email", errors.email)} />
              </Field>
              <Field id="q-phone" label="Telephone number" required error={errors.phone}>
                <input id="q-phone" type="tel" className="field" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={describedBy("q-phone", errors.phone)} />
              </Field>
              <Field id="q-industry" label="Business industry" required error={errors.industry} hint="For example: restaurant, construction, accountancy">
                <input id="q-industry" className="field" value={values.industry} onChange={(e) => set("industry", e.target.value)} aria-invalid={!!errors.industry} aria-describedby={describedBy("q-industry", errors.industry, "hint")} />
              </Field>
              <Field id="q-existingUrl" label="Existing website URL" error={errors.existingUrl} hint="If you already have a website">
                <input id="q-existingUrl" type="url" inputMode="url" placeholder="https://" className="field" value={values.existingUrl} onChange={(e) => set("existingUrl", e.target.value)} aria-invalid={!!errors.existingUrl} aria-describedby={describedBy("q-existingUrl", errors.existingUrl, "hint")} />
              </Field>
            </div>
          )}

          {step === 1 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="q-websiteType" label="Required website type" required error={errors.websiteType}>
                  <select id="q-websiteType" className="field" value={values.websiteType} onChange={(e) => set("websiteType", e.target.value)} aria-invalid={!!errors.websiteType} aria-describedby={describedBy("q-websiteType", errors.websiteType)}>
                    <option value="">Select…</option>
                    {websiteTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field id="q-pages" label="Number of pages" required error={errors.pages}>
                  <select id="q-pages" className="field" value={values.pages} onChange={(e) => set("pages", e.target.value)} aria-invalid={!!errors.pages} aria-describedby={describedBy("q-pages", errors.pages)}>
                    <option value="">Select…</option>
                    {pageRanges.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field id="q-launchDate" label="Desired launch date" error={errors.launchDate}>
                  <input id="q-launchDate" type="date" className="field" value={values.launchDate} min={new Date().toISOString().slice(0, 10)} onChange={(e) => set("launchDate", e.target.value)} aria-invalid={!!errors.launchDate} aria-describedby={describedBy("q-launchDate", errors.launchDate)} />
                </Field>
              </div>
              <fieldset>
                <legend className="field-label">Required features <span className="font-normal text-slate">(choose any)</span></legend>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {featureOptions.map((f) => (
                    <label key={f} className="flex cursor-pointer items-center gap-2.5 rounded-md border border-line px-3 py-2.5 text-sm hover:border-ink has-[:checked]:border-electric-500 has-[:checked]:bg-electric-50">
                      <input type="checkbox" className="size-4 accent-electric-500" checked={values.features.includes(f)} onChange={() => toggleFeature(f)} />
                      {f}
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {step === 2 && (
            <>
              <fieldset aria-describedby={errors.devPackage ? "q-dev-error" : undefined}>
                <legend className="field-label">Preferred development package <span className="text-electric-600">*</span></legend>
                <p className="mb-3 text-xs text-slate">One-time payment.</p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {[...devPackages.map((p) => ({ id: p.id, name: p.name, price: p.fromPrice ? `From ${formatGBP(p.fromPrice)}` : "Bespoke quote" })), { id: "unsure", name: "Not sure — recommend one", price: "We’ll advise" }].map((o) => (
                    <label key={o.id} className={radioCard}>
                      <input type="radio" name="devPackage" value={o.id} checked={values.devPackage === o.id} onChange={() => set("devPackage", o.id)} className="sr-only" />
                      <span className="font-semibold">{o.name}</span>
                      <span className="text-slate">{o.price}</span>
                    </label>
                  ))}
                </div>
                {errors.devPackage && <p id="q-dev-error" className="field-error" role="alert">{errors.devPackage}</p>}
              </fieldset>
              <fieldset aria-describedby={errors.hostingPackage ? "q-host-error" : undefined}>
                <legend className="field-label">Preferred hosting package <span className="text-electric-600">*</span></legend>
                <p className="mb-3 text-xs text-slate">Optional monthly subscription — separate from development.</p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {[...hostingPlans.map((p) => ({ id: p.id, name: p.name, price: `${formatGBP(p.monthlyPrice, { pence: true })}/month`, popular: p.popular })), { id: "none", name: "No hosting needed", price: "I’ll host elsewhere", popular: false }, { id: "unsure", name: "Not sure yet", price: "Discuss with us", popular: false }].map((o) => (
                    <label key={o.id} className={radioCard}>
                      <input type="radio" name="hostingPackage" value={o.id} checked={values.hostingPackage === o.id} onChange={() => set("hostingPackage", o.id)} className="sr-only" />
                      <span className="font-semibold">{o.name}{o.popular && <span className="ml-2 rounded bg-electric-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-electric-600">Most Popular</span>}</span>
                      <span className="text-slate">{o.price}</span>
                    </label>
                  ))}
                </div>
                {errors.hostingPackage && <p id="q-host-error" className="field-error" role="alert">{errors.hostingPackage}</p>}
              </fieldset>
              <Field id="q-budget" label="Estimated budget" required error={errors.budget} hint="For website development (one-time)">
                <select id="q-budget" className="field sm:max-w-xs" value={values.budget} onChange={(e) => set("budget", e.target.value)} aria-invalid={!!errors.budget} aria-describedby={describedBy("q-budget", errors.budget, "hint")}>
                  <option value="">Select…</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <dl className="grid gap-x-6 gap-y-3 rounded-lg bg-paper p-5 text-sm sm:grid-cols-2">
                {[
                  ["Name", values.fullName],
                  ["Business", values.businessName],
                  ["Email", values.email],
                  ["Telephone", values.phone],
                  ["Industry", values.industry],
                  ["Website type", values.websiteType],
                  ["Pages", values.pages],
                  ["Features", values.features.join(", ") || "None selected"],
                  ["Development package", getDevPackage(values.devPackage)?.name ?? "Recommend one"],
                  ["Hosting", getHostingPlan(values.hostingPackage)?.name ?? (values.hostingPackage === "none" ? "No hosting" : "Not sure yet")],
                  ["Budget", values.budget],
                  ["Launch date", values.launchDate ? new Date(values.launchDate).toLocaleDateString("en-GB") : "Flexible"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-slate">{k}</dt>
                    <dd className="font-medium break-words">{v}</dd>
                  </div>
                ))}
              </dl>
              <Field id="q-additionalInfo" label="Additional information" error={errors.additionalInfo} hint="Anything else we should know — goals, examples you like, deadlines">
                <textarea id="q-additionalInfo" rows={5} className="field" value={values.additionalInfo} onChange={(e) => set("additionalInfo", e.target.value)} aria-invalid={!!errors.additionalInfo} aria-describedby={describedBy("q-additionalInfo", errors.additionalInfo, "hint")} />
              </Field>
              <div>
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" className="mt-0.5 size-4 accent-electric-500" checked={values.privacy} onChange={(e) => set("privacy", e.target.checked)} aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "q-privacy-error" : undefined} />
                  <span className="text-slate">
                    I have read the <Link href="/privacy-policy" className="text-electric-600 underline underline-offset-2">privacy policy</Link> and agree to Derry Website Agency storing and using these details to prepare my quotation. <span className="text-electric-600">*</span>
                  </span>
                </label>
                {errors.privacy && <p id="q-privacy-error" className="field-error" role="alert">{errors.privacy}</p>}
              </div>
            </>
          )}
        </div>

        <Honeypot value={values.company_website} onChange={(v) => set("company_website", v)} />
        <div className="mt-6"><FormStatus status={status} /></div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
          {step > 0 ? (
            <button type="button" className="btn-outline" onClick={() => go(step - 1)}>Back</button>
          ) : <span />}
          {step < steps.length - 1 ? (
            <button type="submit" className="btn-primary">Continue</button>
          ) : (
            <button type="submit" className="btn-primary" disabled={pending}>{pending ? "Sending…" : "Send quote request"}</button>
          )}
        </div>
      </form>

      {/* Estimate */}
      <aside aria-labelledby="estimate-title" className="rounded-xl bg-navy-900 p-6 text-white lg:sticky lg:top-24">
        <h2 id="estimate-title" className="eyebrow text-electric-300">Your estimate</h2>
        <div aria-live="polite" className="mt-5 space-y-5">
          <div>
            <p className="text-sm text-white/60">Website development</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">
              {estimate.pkg ? (estimate.pkg.fromPrice ? <>From {formatGBP(estimate.pkg.fromPrice)}</> : "Bespoke quote") : "—"}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-electric-300">One-time payment</p>
            {estimate.pkg && <p className="mt-1 text-sm text-white/70">{estimate.pkg.name} package{!estimate.chosen && " (suggested)"}</p>}
          </div>
          <div className="border-t border-white/10 pt-5">
            <p className="text-sm text-white/60">Hosting &amp; management</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">
              {estimate.hosting ? <>{formatGBP(estimate.hosting.monthlyPrice, { pence: true })}<span className="text-base font-normal text-white/60">/month</span></> : "—"}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-electric-300">Optional recurring monthly</p>
            {estimate.hosting && <p className="mt-1 text-sm text-white/70">{estimate.hosting.name}</p>}
          </div>
          {estimate.exceeds && estimate.suggested && (
            <p className="rounded-md bg-white/5 p-3 text-sm text-white/80">
              Your page count is above what the {estimate.chosen!.name} package includes. The {estimate.suggested.name} package may be a better fit.
            </p>
          )}
          <ul className="space-y-1.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/60">
            <li className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-electric-300" />Estimates are based on our published starting prices and are subject to a final written quotation.</li>
            <li className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-electric-300" />Development is paid once. Hosting is separate and optional.</li>
            <li className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-electric-300" />Domain registration and renewal are charged separately.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
