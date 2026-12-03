import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/content/site";
import { CookieConsent, ConsentedAnalytics } from "@/components/CookieConsent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Website Design Derry | Web Design & Hosting Northern Ireland | Derry Website Agency",
    template: "%s | Derry Website Agency",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "website design Derry",
    "web design Derry",
    "Derry website agency",
    "website development Northern Ireland",
    "affordable website design Northern Ireland",
    "website hosting Derry",
    "managed website hosting Northern Ireland",
    "small business website design",
    "e-commerce website development",
    "website maintenance Derry",
  ],
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#060d1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh">
        {children}
        <CookieConsent />
        <ConsentedAnalytics />
      </body>
    </html>
  );
}
