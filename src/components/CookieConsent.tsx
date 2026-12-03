"use client";
import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState } from "react";

/**
 * UK GDPR / PECR cookie consent.
 * - Strictly necessary cookies (auth session, this consent record) are always on.
 * - Analytics is OFF by default and only loads after explicit opt-in.
 * - "Reject" is as prominent as "Accept"; choices can be changed any time.
 */
const COOKIE = "dwa_consent";
const VERSION = 1;
const OPEN_EVENT = "dwa:open-cookie-settings";
const CHANGE_EVENT = "dwa:consent-changed";

type Consent = { v: number; analytics: boolean; ts: string };

function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie.split("; ").find((c) => c.startsWith(COOKIE + "="));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw.slice(COOKIE.length + 1))) as Consent;
    return parsed.v === VERSION ? parsed : null;
  } catch {
    return null;
  }
}

function writeConsent(analytics: boolean) {
  const value: Consent = { v: VERSION, analytics, ts: new Date().toISOString() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${secure}`;
  if (!analytics) {
    // Remove any analytics cookies previously set.
    document.cookie.split("; ").forEach((c) => {
      const name = c.split("=")[0];
      if (name.startsWith("_ga") || name === "_gid") {
        const host = location.hostname;
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${host.replace(/^www\./, "")}`;
      }
    });
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setVisible(true);
    else setAnalytics(c.analytics);
    const open = () => {
      setAnalytics(readConsent()?.analytics ?? false);
      setCustom(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const save = (value: boolean) => {
    const hadAnalytics = readConsent()?.analytics;
    writeConsent(value);
    setVisible(false);
    setCustom(false);
    if (hadAnalytics && !value) location.reload(); // fully unload analytics scripts
  };

  if (!visible) return null;
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-xl border border-line bg-white p-5 shadow-[0_20px_60px_-20px_rgb(10_23_48/0.35)] sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <h2 id="cookie-title" className="text-base font-semibold">Cookies on this website</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate">
        We use strictly necessary cookies to make this website work. With your permission we&rsquo;d also like to use
        analytics cookies to understand how the site is used. These are off unless you turn them on.{" "}
        <Link href="/cookie-policy" className="text-electric-600 underline underline-offset-2">Cookie policy</Link>
      </p>
      {custom && (
        <fieldset className="mt-4 space-y-3 rounded-lg border border-line p-4">
          <legend className="px-1 text-sm font-medium">Your choices</legend>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked disabled className="mt-0.5 size-4 accent-electric-500" />
            <span>
              <span className="font-medium">Strictly necessary</span>
              <span className="block text-slate">Sign-in, security and remembering your cookie choice. Always on.</span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-0.5 size-4 accent-electric-500"
            />
            <span>
              <span className="font-medium">Analytics</span>
              <span className="block text-slate">Anonymous usage statistics that help us improve the website.</span>
            </span>
          </label>
        </fieldset>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {custom ? (
          <button type="button" className="btn-primary" onClick={() => save(analytics)}>Save choices</button>
        ) : (
          <>
            <button type="button" className="btn-dark" onClick={() => save(true)}>Accept all</button>
            <button type="button" className="btn-dark" onClick={() => save(false)}>Reject non-essential</button>
            <button type="button" className="btn-outline" onClick={() => setCustom(true)}>Customise</button>
          </>
        )}
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}

/** Loads Google Analytics only when a measurement ID is set AND the visitor opted in. */
export function ConsentedAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [allowed, setAllowed] = useState(false);
  const sync = useCallback(() => setAllowed(Boolean(readConsent()?.analytics)), []);
  useEffect(() => {
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    return () => window.removeEventListener(CHANGE_EVENT, sync);
  }, [sync]);
  if (!id || !allowed) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(id)},{anonymize_ip:true});`}
      </Script>
    </>
  );
}
