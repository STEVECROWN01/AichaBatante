import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LegalFooter, LegalHeader, LegalSection, PhotoCredits } from "@/components/legal/Legal";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("/mentions-legales");

/** Mentions légales — informations éditeur, hébergement, propriété intellectuelle et crédits photo. */
export default function MentionsLegalesPage() {
  return (
    <Container className="min-h-[70svh] max-w-4xl">
      <Link href="/" className="inline-flex items-center gap-2 pt-28 text-[14px] font-medium text-anthracite-500 transition hover:text-navy-900 sm:pt-32">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour à l&apos;accueil
      </Link>

      <LegalHeader
        eyebrow="Informations légales"
        title="Mentions légales"
        lead="Conformément aux obligations applicables, cette page présente les informations relatives à l'éditeur, à l'hébergement et à l'utilisation du site."
      />

      <LegalSection title="Éditeur du site">
        <p>
          Le site officiel de {site.name} est édité à titre d&apos;activité entrepreneuriale par {site.name}, entrepreneure établie au{" "}
          {site.country} ({site.location}).
        </p>
        <p>
          Activités présentées : location de biens immobiliers et résidences meublées (A Immobilier) ; importation et vente de véhicules.
        </p>
        <p>
          Contact : WhatsApp {site.whatsapp.display}.
        </p>
      </LegalSection>

      <LegalSection title="Directrice de la publication">
        <p>{site.name} est la directrice de la publication du site.</p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>
          Le site est hébergé par {site.hosting.name}
          {site.hosting.website ? (
            <>
              {" "}
              (
              <a href={site.hosting.website} target="_blank" rel="noopener noreferrer" className="underline decoration-navy-900/30 underline-offset-4 hover:text-navy-900">
                {site.hosting.website.replace(/^https?:\/\//, "")}
              </a>
              )
            </>
          ) : null}
          . Toute requête relative au contenu du site peut être adressée à l&apos;éditeur via WhatsApp.
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          Sauf mention contraire, les contenus rédactionnels (textes, structure, éléments graphiques, nom et monogramme de la marque)
          présents sur ce site sont la propriété de l&apos;éditeur et ne peuvent être reproduits ou réutilisés sans autorisation préalable.
        </p>
        <p>
          Les marques Jetour, Changan et BYD citées sur ce site appartiennent à leurs propriétaires respectifs ; elles ne sont mentionnées
          qu&apos;à titre informatif, sans lien d&apos;affiliation ni agrément.
        </p>
        <p>
          Les photographies illustrant le site proviennent de banques d&apos;images sous licence libre (Unsplash License, CC BY-SA 4.0).
          Le détail des crédits figure ci-dessous.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité">
        <p>
          Les informations relatives aux biens immobiliers, aux véhicules et aux disponibilités sont communiquées selon les offres en
          cours et ne constituent pas des offres contractuelles. Toute demande fait l&apos;objet d&apos;une confirmation préalable.
        </p>
      </LegalSection>

      <LegalSection title="Crédits photographiques">
        <p className="text-[14px] text-anthracite-500">
          Les photographies de véhicules représentent les modèles cités à titre d&apos;illustration ; elles ne constituent pas une offre de
          vente. Les images immobilières sont illustratives. Le portrait de la section « Univers personnel » est un visuel éditorial
          libre de droits, et non une photographie d&apos;Aïcha la Battante.
        </p>
        <PhotoCredits />
      </LegalSection>

      <LegalFooter />
    </Container>
  );
}
