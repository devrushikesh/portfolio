import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const rules = { userAgent: "*", allow: "/" };
  return siteConfig.url.startsWith("http")
    ? { rules, sitemap: `${siteConfig.url}/sitemap.xml` }
    : { rules };
}
