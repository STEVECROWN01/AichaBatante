/**
 * Identité de la marque et coordonnées.
 * Source unique de vérité pour l'ensemble du site.
 */
export const site = {
  name: "Aïcha la Battante",
  nameUppercase: "AÏCHA LA BATTANTE",
  tagline: "Votre confiance, notre engagement. Vos projets, notre priorité.",
  baseline: "Une personnalité. Des activités. Des opportunités.",
  country: "Burkina Faso",
  location: "Ouagadougou, Burkina Faso",

  /** Canal de contact principal. */
  whatsapp: {
    display: "+226 77 50 29 17",
    /** Format international sans « + », requis par wa.me */
    e164: "22677502917",
    url: "https://wa.me/22677502917",
  },

  /**
   * Réseaux sociaux officiels.
   * Les deux comptes affichent le numéro WhatsApp de la marque.
   * Laisser une chaîne vide ("") pour désactiver un lien : le site n'affiche
   * alors aucun bouton non fonctionnel.
   */
  socials: {
    tiktok: "https://www.tiktok.com/@aicha.la.battante",
    facebook: "https://www.facebook.com/gatodanniverssaire",
  },

  /**
   * Visuel de la section « Univers personnel ».
   * Par défaut : portrait éditorial libre de droits (Oladimeji Odunsi, Unsplash License),
   * choisi pour son élégance — le visage y est dissimulé, afin de ne pas présenter
   * une autre personne comme étant Aïcha la Battante.
   * Dès qu'une photographie authentique et validée est disponible, la déposer dans
   * `public/images/portrait.jpg` et renseigner ci-dessous : src: "/images/portrait.jpg".
   */
  portrait: {
    src: "https://images.unsplash.com/photo-1552793084-49132af00ff1",
    alt: "Portrait éditorial d'une femme élégante portant de grandes boucles d'oreille, le visage dissimulé par ses cheveux",
    credit: {
      author: "Oladimeji Odunsi",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/woman-wearing-diamond-earrings-Yi4Zs64l0tE",
      subject: "Portrait éditorial (section Univers personnel)",
    },
  },

  /** Plateforme d'hébergement du site (mentions légales). À ajuster lors d'un changement d'hébergeur. */
  hosting: {
    name: "ZCode Sites",
    website: "https://z.ai",
  },

  /** Année de copyright affichée dans le pied de page (valeur du copywriting). */
  copyrightYear: 2026,

  /** Date de dernière mise à jour du contenu (sitemap). */
  lastUpdated: "2026-12-31",

  /**
   * URL publique du site (sans slash final). Définie par NEXT_PUBLIC_SITE_URL
   * au moment de la compilation ; utilisée pour le SEO (canonical, Open Graph, sitemap).
   * Sur Vercel, à défaut de cette variable, l'adresse de production du projet est utilisée.
   */
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL),
} as const;

export type SocialKey = keyof typeof site.socials;

/** URL publique du site, sans slash final ; accepte une valeur avec ou sans protocole. */
function normalizeUrl(value: string | undefined): string {
  const trimmed = value?.trim().replace(/\/$/, "") ?? "";
  if (!trimmed) return "";
  return /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
}
