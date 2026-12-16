import type { MetadataRoute } from "next";

const SITE_URL = "https://accessly.shadow-coding.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
