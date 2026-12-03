"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
      {items.map((i) => {
        const active = pathname === i.href || (i.href.split("/").length > 2 && pathname.startsWith(i.href));
        return (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={active ? "page" : undefined}
              className="block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-slate hover:bg-white hover:text-ink aria-[current=page]:bg-white aria-[current=page]:text-ink aria-[current=page]:shadow-[inset_2px_0_0_var(--color-electric-500)]"
            >
              {i.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
