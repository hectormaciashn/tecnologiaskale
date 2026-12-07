import type { MetadataRoute } from "next";
import { isStaging, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Staging must never be indexed.
  if (isStaging) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
