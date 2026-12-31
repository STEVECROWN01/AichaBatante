/** Navigation principale (une page, ancres de sections). */
export const navItems = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Immobilier", href: "/#immobilier" },
  { label: "Automobile", href: "/#automobile" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Contact", href: "/#contact" },
] as const;

export const headerCta = "Faire une demande";

/** Identifiants des sections suivis pour surligner le lien actif dans l'en-tête. */
export const sectionIds = ["accueil", "immobilier", "automobile", "a-propos", "contact"] as const;
