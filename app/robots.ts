import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

// Generated once at build time (static export for GitHub Pages).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
