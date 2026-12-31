import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const BASE = site.url || "http://localhost:3000";

// Route de métadonnées : toujours générée à la compilation (compatible export statique).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);
  return [
    { url: `${BASE}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/mentions-legales`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/confidentialite`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
