import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/portal", "/admin", "/api/", "/auth/", "/login", "/signup", "/forgot-password", "/update-password"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
