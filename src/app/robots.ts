import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Fully static — required for `output: export` (GitHub Pages), harmless otherwise.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Everyone is welcome, AI crawlers included: named so the choice is explicit.
      {
        userAgent: ["*", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"],
        allow: "/",
        disallow: ["/api/", "/it/admin", "/en/admin"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
