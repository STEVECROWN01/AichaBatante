import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Route de métadonnées : toujours générée à la compilation (compatible export statique).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Immobilier & véhicules importés`,
    short_name: site.name,
    description: "A Immobilier (location, résidences meublées) et commande de véhicules importés de Chine (Jetour, Changan, BYD).",
    start_url: "/",
    display: "standalone",
    lang: "fr",
    background_color: "#0b1a33",
    theme_color: "#0b1a33",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
