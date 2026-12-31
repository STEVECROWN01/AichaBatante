import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LegalFooter, LegalHeader, LegalSection } from "@/components/legal/Legal";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("/confidentialite");

/** Politique de confidentialité — décrit uniquement des faits avérés sur le traitement des données par le site. */
export default function ConfidentialitePage() {
  return (
    <Container className="min-h-[70svh] max-w-4xl">
      <Link href="/" className="inline-flex items-center gap-2 pt-28 text-[14px] font-medium text-anthracite-500 transition hover:text-navy-900 sm:pt-32">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour à l&apos;accueil
      </Link>

      <LegalHeader
        eyebrow="Données personnelles"
        title="Politique de confidentialité"
        lead="Cette politique explique, en toute transparence, quelles données le site utilise — et surtout, celles qu'il n'utilise pas."
      />

      <LegalSection title="Responsable du traitement">
        <p>
          Le responsable du traitement des données est {site.name}, entrepreneure établie au {site.country} ({site.location}).
        </p>
        <p>Contact pour toute question relative aux données personnelles : WhatsApp {site.whatsapp.display}.</p>
      </LegalSection>

      <LegalSection title="Un site sans traceur, sans cookie, sans mesure d'audience">
        <p>
          Le site ne dépose aucun cookie, n&apos;intègre aucun outil de mesure d&apos;audience ou de marketing et ne charge aucun script
          tiers. Les pages consultées ne donnent lieu à aucune collecte de données personnelles par nos soins.
        </p>
        <p>
          À l&apos;exception des demandes transmises au prestataire d&apos;hébergement nécessaires au fonctionnement du site (adresse IP,
          journaux techniques conservés pour la sécurité), aucune donnée n&apos;est enregistrée lors de la simple consultation.
        </p>
      </LegalSection>

      <LegalSection title="Le formulaire « Faire une demande »">
        <p>
          Le formulaire permet de préparer un message destiné à l&apos;équipe. Les informations saisies (domaine de la demande, message, nom,
          numéro) restent sur votre appareil et servent uniquement à composer le message.
        </p>
        <p>
          Elles ne sont ni transmises ni enregistrées par ce site. Le message n&apos;est envoyé que si vous le validez vous-même dans
          l&apos;application WhatsApp ; il relève alors de votre conversation avec l&apos;équipe, qui l&apos;utilise uniquement pour répondre
          à votre demande.
        </p>
      </LegalSection>

      <LegalSection title="WhatsApp et liens externes">
        <p>
          Les boutons de contact ouvrent l&apos;application WhatsApp, un service édité par Meta. Toute conversation engagée sur WhatsApp est
          régie par la politique de confidentialité de ce service, que nous vous invitons à consulter.
        </p>
        <p>
          Les liens vers les réseaux sociaux (TikTok, Facebook) et vers les sources des photographies conduisent vers des sites tiers dont les
          pratiques de protection des données sont indépendantes de la nôtre.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Conformément à la loi n° 001-2021/AN du 30 mars 2021 portant protection des personnes à l&apos;égard du traitement des données
          à caractère personnel au Burkina Faso, vous disposez de droits d&apos;accès, de rectification, d&apos;opposition et d&apos;effacement
          sur les données vous concernant. Pour les exercer, contactez-nous sur WhatsApp au {site.whatsapp.display}.
        </p>
        <p>Vous pouvez également saisir la Commission de l&apos;informatique et des libertés (CIL) du Burkina Faso.</p>
      </LegalSection>

      <LegalFooter />
    </Container>
  );
}
