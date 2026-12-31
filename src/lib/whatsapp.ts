import { site } from "@/content/site";

/** Lien WhatsApp avec message prérempli. */
export function waLink(text?: string): string {
  return text ? `${site.whatsapp.url}?text=${encodeURIComponent(text)}` : site.whatsapp.url;
}

export type RequestDomain = "immobilier" | "automobile" | "collaboration";

/** Messages WhatsApp préremplis selon le domaine. */
export const whatsappMessages: Record<RequestDomain | "general", string> = {
  immobilier:
    "Bonjour Aïcha la Battante, je souhaite obtenir des informations sur vos services immobiliers (location ou résidence meublée).",
  automobile:
    "Bonjour Aïcha la Battante, je souhaite obtenir des informations sur vos véhicules importés de Chine (Jetour, Changan, BYD ou autre marque).",
  collaboration:
    "Bonjour Aïcha la Battante, je souhaite vous proposer une collaboration professionnelle / un partenariat.",
  general: "Bonjour Aïcha la Battante, je vous contacte depuis votre site web pour vous présenter mon projet.",
};

/** Options du formulaire de demande par domaine. */
export const requestOptions: Record<RequestDomain, { label: string; title: string; description: string; choices?: { value: string; label: string }[]; choiceLabel?: string; placeholder: string }> = {
  immobilier: {
    label: "Demande immobilière",
    title: "Votre projet immobilier",
    description: "Location, résidence meublée ou information sur un bien : indiquez votre besoin, notre équipe vous répondra sur WhatsApp.",
    choiceLabel: "Votre besoin",
    choices: [
      { value: "Location d'un bien immobilier", label: "Location" },
      { value: "Résidence meublée", label: "Résidence meublée" },
      { value: "Informations sur un bien ou réservation", label: "Information / réservation" },
    ],
    placeholder: "Ex. : je recherche une résidence meublée pour un séjour de deux semaines à Ouagadougou…",
  },
  automobile: {
    label: "Demande automobile",
    title: "Votre projet automobile",
    description: "Un modèle en tête ou besoin d'être orienté ? Précisez votre recherche, notre équipe étudiera votre demande.",
    choiceLabel: "Marque souhaitée",
    choices: [
      { value: "Jetour", label: "Jetour" },
      { value: "Changan", label: "Changan" },
      { value: "BYD", label: "BYD" },
      { value: "Autre marque", label: "Autre marque" },
    ],
    placeholder: "Ex. : je souhaite commander un SUV Jetour X70 Plus, gris, boîte automatique…",
  },
  collaboration: {
    label: "Collaboration professionnelle",
    title: "Proposer une collaboration",
    description: "Partenariat, collaboration professionnelle ou communication : présentez votre proposition.",
    choiceLabel: "Type de demande",
    choices: [
      { value: "Partenariat", label: "Partenariat" },
      { value: "Collaboration professionnelle", label: "Collaboration" },
      { value: "Communication", label: "Communication" },
    ],
    placeholder: "Ex. : je représente une marque et souhaite discuter d'un partenariat…",
  },
};

export type RequestDraft = {
  domain: RequestDomain;
  choice: string;
  name: string;
  contact: string;
  message: string;
};

/** Construit le message WhatsApp final à partir du formulaire de demande. */
export function buildRequestMessage(draft: RequestDraft): string {
  const lines = [whatsappMessages[draft.domain]];
  if (draft.choice) lines.push("", `${requestOptions[draft.domain].choiceLabel} : ${draft.choice}`);
  if (draft.message.trim()) lines.push("", draft.message.trim());
  const signature = [draft.name.trim(), draft.contact.trim()].filter(Boolean).join(" — ");
  if (signature) lines.push("", `— ${signature}`);
  return lines.join("\n");
}
