import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Route de métadonnées : toujours générée à la compilation (compatible export statique).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url || "http://localhost:3000"}/sitemap.xml`,
  };
}
