import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { waLink, whatsappMessages } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <Container className="flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
      <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-600">Erreur 404</p>
      <h1 className="mt-4 text-[2.4rem] leading-tight text-navy-900 sm:text-[3.2rem]">Cette page n&apos;existe pas ou a été déplacée.</h1>
      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-anthracite-500">
        Retrouvez nos activités immobilières et automobiles depuis la page d&apos;accueil, ou contactez-nous directement.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button variant="primary" size="lg" href="/">Retour à l&apos;accueil</Button>
        <Button variant="outline-dark" size="lg" href={waLink(whatsappMessages.general)} external>Nous contacter sur WhatsApp</Button>
      </div>
    </Container>
  );
}
