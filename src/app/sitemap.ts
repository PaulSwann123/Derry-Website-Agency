import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { demoSites } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/services", 0.9, "monthly"],
    ["/website-pricing", 0.9, "monthly"],
    ["/website-hosting", 0.9, "monthly"],
    ["/request-a-quote", 0.9, "monthly"],
    ["/portfolio", 0.7, "monthly"],
    ["/about", 0.7, "monthly"],
    ["/contact", 0.7, "yearly"],
    ["/faq", 0.6, "monthly"],
    ["/client-portal", 0.4, "yearly"],
    ["/privacy-policy", 0.2, "yearly"],
    ["/terms-and-conditions", 0.2, "yearly"],
    ["/cookie-policy", 0.2, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority })),
    ...demoSites.map((d) => ({ url: `${site.url}/portfolio/${d.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
