import type { ReactNode } from "react";

export function BrowserFrame({ children, url, className = "" }: { children: ReactNode; url: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-navy-800 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/10 px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        <div className="flex-1 truncate rounded bg-navy-950/70 px-3 py-1 font-mono text-[10px] text-white/55">{url}</div>
      </div>
      <div className="h-full overflow-y-auto bg-white">{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[2rem] border border-white/15 bg-navy-900 p-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.7)] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[1.55rem] bg-white">
        <div className="absolute top-1.5 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-navy-900" aria-hidden="true" />
        <div className="h-full overflow-y-auto pt-6">{children}</div>
      </div>
    </div>
  );
}
