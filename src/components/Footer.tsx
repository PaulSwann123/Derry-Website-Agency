import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav, site } from "@/content/site";
import { CookieSettingsButton } from "./CookieConsent";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-5 text-sm leading-relaxed text-white/65">{site.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Website design, development and hosting from Derry/Londonderry — for businesses across Northern Ireland, the UK and
            the Republic of Ireland.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-white/80">
            {site.contact.email && (
              <p>
                <a className="hover:text-white" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </p>
            )}
            {site.contact.phone && (
              <p>
                <a className="hover:text-white" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a>
              </p>
            )}
            {site.contact.address && <p>{site.contact.address}</p>}
            {!site.contact.email && !site.contact.phone && (
              <p>
                <Link href="/contact" className="underline underline-offset-2 hover:text-white">Send us a message</Link>
              </p>
            )}
          </address>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(footerNav).map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/50">{heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/80 hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legal.entityName}
            {site.legal.companyNumber && <> · Company no. {site.legal.companyNumber}</>}
            {site.legal.vatNumber && <> · VAT no. {site.legal.vatNumber}</>}
          </p>
          <CookieSettingsButton className="text-left text-white/55 underline-offset-2 hover:text-white hover:underline" />
        </div>
      </div>
    </footer>
  );
}
