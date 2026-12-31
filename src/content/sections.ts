/**
 * Copywriting — Section 07. Preuves sociales.
 * La section « Ils parlent d'Aïcha » ne reprend que des déclarations publiques réelles,
 * avec leur source. Les témoignages clients (`items`) ne sont publiés qu'avec
 * l'accord écrit de la personne concernée.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** Contexte facultatif, ex. « Location à Ouagadougou ». */
  context?: string;
  /** Initiales affichées dans l'avatar (aucune photo par défaut). */
  initials: string;
};

export type PublicQuote = {
  quote: string;
  /** Auteur ou page ayant publié la déclaration. */
  author: string;
  kind: string;
  url: string;
};

export const testimonialsCopy = {
  title: "Une communauté importante. Une relation qui va au-delà des réseaux sociaux.",
  lead: "La confiance se construit dans la durée, à travers les échanges, les expériences et les engagements tenus.",
  quotesTitle: "Ils parlent d'Aïcha",
  /** Déclarations publiques réelles, publiées sur Facebook et vérifiées en décembre 2026. */
  publicQuotes: [
    {
      quote: "Un bel exemple pour les jeunes entrepreneures Burkinabè et Africaines.",
      author: "African Business Center",
      kind: "Page Facebook",
      url: "https://www.facebook.com/61567436231838/posts/burkina-a%C3%AFcha-la-battante-est-une-influenceuse-et-entrepreneure-burkinab%C3%A8-tr%C3%A8s/122236579940581207",
    },
    {
      quote: "Aïcha la battante, de vendeuse de fruits dans les rues de Ouagadougou, aujourd'hui elle gère son propre entreprise.",
      author: "AgriCenter Express",
      kind: "Page Facebook",
      url: "https://www.facebook.com/100064148017465/posts/-a%C3%AFcha-la-battante-de-vendeuse-de-fruits-dans-les-rues-de-ouagadougou-aujourdhui/1349923297155925",
    },
    {
      quote: "De la vendeuse ambulante à la cheffe d'entreprise.",
      author: "Essohouna Tchamie",
      kind: "Publication Facebook",
      url: "https://www.facebook.com/essohouna.tchamie.2025/posts/burkina-la-jeune-entrepreneure-a%C3%AFcha-la-battante-toujours-croire-%C3%A0-un-lendemain/122199514028596978",
    },
  ] as PublicQuote[],
  quotesNote: "Extraits de publications Facebook publiques, consultées en décembre 2026.",
  /** Témoignages clients : à renseigner uniquement avec l'accord des personnes concernées. */
  customersTitle: "Ils ont sollicité nos services",
  intro: "Retrouvez ici les témoignages de personnes ayant déjà sollicité nos services.",
  disclaimer: "Les témoignages présentés concernent des expériences réelles et sont publiés avec l'accord des personnes concernées.",
  cta: "Échanger avec l'équipe sur WhatsApp",
  items: [] as Testimonial[],
} as const;

/** Copywriting — Section 08. FAQ */
export const faqCopy = {
  title: "Vous avez des questions ? Voici quelques réponses.",
  lead: "Une autre question ? Contactez-nous directement sur WhatsApp.",
  cta: "Nous écrire sur WhatsApp",
  items: [
    {
      question: "Comment contacter Aïcha la Battante pour une demande immobilière ?",
      answer:
        "Vous pouvez nous contacter directement sur WhatsApp en précisant votre besoin : location, résidence meublée ou demande d'informations sur un bien.",
    },
    {
      question: "Comment obtenir des informations sur les véhicules disponibles ?",
      answer: "Contactez notre équipe sur WhatsApp pour connaître les modèles proposés et les possibilités de commande.",
    },
    {
      question: "Est-il possible de demander un véhicule qui ne figure pas dans les publications ?",
      answer:
        "Vous pouvez nous communiquer la marque, le modèle et les caractéristiques du véhicule recherché. Notre équipe pourra étudier votre demande et vous renseigner sur les possibilités.",
    },
    {
      question: "Les services sont-ils accessibles uniquement au Burkina Faso ?",
      answer:
        "Les demandes peuvent être effectuées à distance. Les modalités de chaque service, notamment les conditions de location ou d'acquisition d'un véhicule, sont communiquées selon votre situation.",
    },
    {
      question: "Comment obtenir des informations sur une réservation immobilière ?",
      answer: "Contactez-nous directement en indiquant le type de logement recherché et les informations utiles concernant votre séjour.",
    },
    {
      question: "Comment collaborer avec Aïcha la Battante ?",
      answer: "Pour toute demande de partenariat, de collaboration professionnelle ou de communication, contactez-nous directement par WhatsApp.",
    },
  ],
} as const;

/** Copywriting — Section 09. Appel à l'action final */
export const finalCtaCopy = {
  title: "Votre prochain projet pourrait commencer par une simple conversation.",
  lead: "Un logement à trouver ? Un véhicule à commander ? Une question sur nos activités ? Une proposition de collaboration ?",
  punch: "Ne restez pas sans réponse.",
  body: "Présentez-nous votre besoin. Notre équipe sera disponible pour échanger avec vous et vous orienter vers les prochaines étapes.",
  cta: "Nous contacter sur WhatsApp",
  micro: "Un premier échange pour mieux comprendre votre projet.",
} as const;

/** Copywriting — Section 10. Footer */
export const footerCopy = {
  exploreTitle: "Explorez nos univers :",
  links: [
    { label: "A Immobilier", href: "/#immobilier" },
    { label: "Importation et vente de véhicules", href: "/#automobile" },
    { label: "À propos d'Aïcha", href: "/#a-propos" },
    { label: "Contact", href: "/#contact" },
  ],
  socialsTitle: "Retrouvez-nous sur les réseaux sociaux :",
  contactTitle: "Contact professionnel :",
  legalLinks: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
  ],
  disclaimer:
    "Les informations relatives aux biens immobiliers, aux véhicules et aux disponibilités sont communiquées selon les offres en cours. Toute demande fait l'objet d'une confirmation préalable.",
} as const;
