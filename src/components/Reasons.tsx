import { reasons } from "@/content/process";

export function Reasons() {
  return (
    <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {reasons.map((r) => (
        <div key={r.title} className="border-l-2 border-electric-500 pl-5">
          <dt className="text-base font-semibold">{r.title}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-slate">{r.body}</dd>
        </div>
      ))}
    </dl>
  );
}
