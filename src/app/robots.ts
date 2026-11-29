import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://irtezaasadrizvi.github.io";

// Don't block /_next/: Google needs the CSS and JS there to render pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
