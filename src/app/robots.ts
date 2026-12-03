import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Tells search engines what to crawl and where the sitemap is. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Client contracts, checkout demos and API routes are not meant for search results.
        disallow: ["/api/", "/*/contract", "/templates/*/checkout"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
