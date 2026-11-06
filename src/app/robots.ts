import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Every crawler is welcome, including search engines and AI answer tools
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
