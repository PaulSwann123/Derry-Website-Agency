import { processSteps } from "@/content/process";

export function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="grid gap-px overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-3" style={{ background: dark ? "rgb(255 255 255 / 0.1)" : "var(--color-line)" }}>
      {processSteps.map((s, i) => (
        <li key={s.title} className={`relative p-7 ${dark ? "bg-navy-900" : "bg-white"}`}>
          <div className="flex items-center gap-3">
            <span className={`flex size-9 items-center justify-center rounded-full border font-mono text-sm ${dark ? "border-electric-400 text-electric-300" : "border-electric-500 text-electric-600"}`}>
              {i + 1}
            </span>
            <span className={`h-px flex-1 ${dark ? "bg-white/10" : "bg-line"}`} aria-hidden="true" />
          </div>
          <h3 className={`mt-5 text-lg font-semibold tracking-tight ${dark ? "text-white" : ""}`}>{s.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-slate"}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
