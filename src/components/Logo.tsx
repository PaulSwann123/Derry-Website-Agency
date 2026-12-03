import Link from "next/link";

/**
 * Text-based wordmark. The forward slash nods to the city's two names —
 * Derry/Londonderry — and doubles as the agency's "build" mark.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "dark" ? "text-ink" : "text-white";
  const sub = tone === "dark" ? "text-slate" : "text-white/60";
  return (
    <Link href="/" className={`group inline-flex items-end gap-2.5 leading-none ${className}`} aria-label="Derry Website Agency — home">
      <span className={`text-[1.6rem] font-bold tracking-[-0.06em] ${main}`}>
        derry<span className="text-electric-500">/</span>
      </span>
      <span className={`mb-[3px] hidden font-mono text-[0.6rem] font-medium uppercase leading-[1.15] tracking-[0.2em] sm:block ${sub}`}>
        Website
        <br />
        Agency
      </span>
    </Link>
  );
}
