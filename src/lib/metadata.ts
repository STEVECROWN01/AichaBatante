import type { Metadata } from "next";
import { site } from "@/content/site";

const title = "Aïcha la Battante — Immobilier & véhicules importés du Burkina Faso";
const description =
  "Aïcha la Battante : location immobilière, résidences meublées (A Immobilier) et commande de véhicules importés de Chine (Jetour, Changan, BYD). Contact direct sur WhatsApp.";

/** Balises Meta + Open Graph + Twitter. Les URL absolues ne sont émises que si NEXT_PUBLIC_SITE_URL est défini. */
export function buildMetadata(path = "/"): Metadata {
  const url = site.url ? `${site.url}${path}` : undefined;
  const images = site.url ? [{ url: `${site.url}/opengraph-image`, width: 1200, height: 630, alt: title }] : undefined;

  return {
    metadataBase: site.url ? new URL(site.url) : undefined,
    title: { default: title, template: `%s | ${site.name}` },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      title,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.map((i) => i.url),
    },
    robots: { index: true, follow: true },
  };
}
