import { ArrowRight, ClipboardList, Compass, Home, Info, Key, PackageCheck, Search, Ship } from "lucide-react";
import type { ComponentType } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RequestButton } from "@/components/ui/RequestButton";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { activitiesCopy, automobileCopy, immobilierCopy } from "@/content/activities";
import { images, type ImageKey } from "@/content/images";
import { resolveImage } from "@/lib/local-images";
import { processCopy } from "@/content/about";
import { waLink, whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const serviceIcons: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  key: Key,
  home: Home,
  clipboard: ClipboardList,
};

const stepIcons: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  compass: Compass,
  message: Compass,
  info: Info,
  arrow: ArrowRight,
};

/* -------------------------------------------------------------------------- */
/*  Nos activités — introduction                                              */
/* -------------------------------------------------------------------------- */
export function Activities() {
  return (
    <div id="activites" className="scroll-mt-28 bg-ivory-50 pt-16 sm:pt-24 lg:pt-32">
      <Container>
        <Reveal className="max-w-3xl">
          <SectionHeading eyebrow="Nos activités" title={activitiesCopy.title} lead={activitiesCopy.lead} />
        </Reveal>
      </Container>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pôle 1 — A Immobilier                                                     */
/* -------------------------------------------------------------------------- */
export function Immobilier() {
  return (
    <section id="immobilier" aria-labelledby="immobilier-title" className="bg-ivory-50 py-16 sm:py-20 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Composition photographique : villa, bâtiment, salon */}
        <Reveal className="lg:col-span-6">
          <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
            <div className="relative col-span-12 aspect-[16/11] overflow-hidden rounded-[24px] sm:col-span-8 sm:aspect-[4/5]">
              <RevealImage image="immobilierMain" sizes="(min-width: 640px) 40vw, 100vw" />
            </div>
            <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1 sm:gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:flex-1">
                <Photo image={images.residenceBuilding} sizes="(min-width: 640px) 22vw, 50vw" className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] hover:scale-105" />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:flex-1">
                <Photo image={images.residenceLiving} sizes="(min-width: 640px) 22vw, 50vw" className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] hover:scale-105" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-4">
          <Reveal>
            <Eyebrow>
              {immobilierCopy.index}. {immobilierCopy.name}
            </Eyebrow>
            <h3 id="immobilier-title" className="mt-4 text-[32px] leading-[1.1] text-navy-900 sm:text-[40px] lg:text-[46px]">
              {immobilierCopy.title}
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 font-display text-[22px] italic leading-snug text-navy-800 sm:text-[24px]">{immobilierCopy.lead}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-anthracite-500">{immobilierCopy.body}</p>
          </Reveal>

          <Reveal delay={0.16} className="mt-8">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-600">{immobilierCopy.servicesTitle}</h4>
            <ul className="mt-4 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {immobilierCopy.services.map((service) => {
                const Icon = serviceIcons[service.icon] ?? Home;
                return (
                  <li key={service.title} className="group flex gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition-colors duration-300 group-hover:border-champagne-500 group-hover:bg-champagne-500/10 group-hover:text-champagne-600">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <p className="pt-1.5 text-[16px] font-medium leading-snug text-navy-900">{service.title}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-anthracite-500">{immobilierCopy.footer}</p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <RequestButton domain="immobilier" variant="primary" size="lg">
              {immobilierCopy.ctaPrimary}
            </RequestButton>
            <Button variant="outline-dark" size="lg" href={waLink(whatsappMessages.immobilier)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
              {immobilierCopy.ctaSecondary}
            </Button>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-5 text-[12px] italic text-anthracite-400">{immobilierCopy.note}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pôle 2 — Importation et vente de véhicules                               */
/* -------------------------------------------------------------------------- */
export function Automobile() {
  return (
    <section id="automobile" aria-labelledby="automobile-title" className="relative overflow-hidden bg-navy-900 py-20 text-ivory-50 sm:py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-anthracite-950 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-navy-700/50 blur-[120px]" />
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]" />

      <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Reveal>
            <Eyebrow tone="dark">
              {automobileCopy.index}. {automobileCopy.name}
            </Eyebrow>
            <h3 id="automobile-title" className="mt-4 text-[32px] leading-[1.1] text-ivory-50 sm:text-[40px] lg:text-[46px]">
              {automobileCopy.title}
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 font-display text-[22px] italic leading-snug text-champagne-200/90 sm:text-[24px]">{automobileCopy.lead}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ivory-200/70">{automobileCopy.body}</p>
          </Reveal>

          {/* Les trois étapes du service */}
          <Reveal delay={0.16} className="mt-8">
            <ul className="grid gap-3 sm:grid-cols-3">
              {[
                { Icon: Search, title: "Recherche", text: "Un modèle en tête ? Notre équipe étudie votre demande." },
                { Icon: Ship, title: "Sélection", text: "Des modèles de différentes marques, selon les possibilités disponibles." },
                { Icon: PackageCheck, title: "Commande", text: "Une démarche simplifiée, sans gérer seul toutes les démarches." },
              ].map((step) => (
                <li key={step.title} className="rounded-2xl border border-ivory-50/10 bg-ivory-50/[0.04] p-4 backdrop-blur-sm transition-colors duration-300 hover:border-champagne-500/40 hover:bg-ivory-50/[0.07]">
                  <step.Icon className="h-5 w-5 text-champagne-400" aria-hidden="true" />
                  <p className="mt-3 text-[15px] font-semibold text-ivory-50">{step.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory-200/65">{step.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="sr-only">{automobileCopy.brandsTitle}</p>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory-200/65">{automobileCopy.footer}</p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <RequestButton domain="automobile" variant="champagne" size="lg">
              {automobileCopy.ctaPrimary}
            </RequestButton>
            <Button variant="outline-light" size="lg" href={waLink(whatsappMessages.automobile)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
              {automobileCopy.ctaSecondary}
            </Button>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          {/* Photographie principale + cartes des marques */}
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
              <Photo image={images.autoMain} sizes="(min-width: 1024px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] hover:scale-[1.04]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/0 to-navy-950/0" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <p className="max-w-[220px] font-display text-[22px] leading-tight text-ivory-50">Des véhicules importés de Chine, une démarche simplifiée.</p>
                <span className="rounded-full border border-ivory-50/20 bg-navy-950/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-300 backdrop-blur-md">
                  Commande sur demande
                </span>
              </div>
            </div>
          </Reveal>

          <h4 className="sr-only">{automobileCopy.brandsTitle}</h4>
          <ul className="mt-4 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0" aria-label="Marques proposées">
            {automobileCopy.brands.map((brand, index) => (
              <li key={brand.name} className="min-w-[62%] snap-start sm:min-w-0">
                <Reveal delay={index * 0.08}>
                  <div className="group overflow-hidden rounded-2xl border border-ivory-50/10 bg-navy-950/60 transition-colors duration-300 hover:border-champagne-500/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Photo
                        image={resolveImage(brand.image as ImageKey)}
                        sizes="(min-width: 640px) 16vw, 62vw"
                        className="opacity-85 grayscale transition-[filter,transform,opacity] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    </div>
                    <div className="px-3.5 py-3">
                      <p className="text-[15px] font-semibold text-ivory-50">{brand.name}</p>
                      <p className="text-[12px] text-ivory-200/60">{brand.model}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-4 text-[14px] text-ivory-200/70">
              {automobileCopy.brandsTitle} <span className="text-champagne-300">{automobileCopy.brands.map((b) => b.name).join(" · ")}</span> — {automobileCopy.brandsFooter}
            </p>
            <p className="mt-2 text-[12px] italic text-ivory-200/50">{automobileCopy.note}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Comment ça fonctionne ?                                                   */
/* -------------------------------------------------------------------------- */
export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-ivory-200 py-16 sm:py-24 lg:py-32">
      <Container>
        <Reveal className="max-w-3xl">
          <SectionHeading id="process-title" eyebrow="Comment ça fonctionne ?" title={processCopy.title} />
        </Reveal>

        <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {/* Liaison horizontale sur grand écran */}
          <div aria-hidden="true" className="hairline absolute left-0 right-0 top-6 hidden lg:block" />
          {processCopy.steps.map((step, index) => {
            const Icon = stepIcons[step.icon] ?? Compass;
            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.1} className="group">
                  <div className="relative z-10 flex items-center gap-4 lg:block">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-champagne-500 bg-ivory-200 font-display text-[20px] text-navy-900 shadow-[0_0_0_6px_rgb(198_162_92/0.15)] transition-all duration-300 group-hover:bg-champagne-500 group-hover:shadow-[0_0_0_10px_rgb(198_162_92/0.2)] lg:grid">
                      0{index + 1}
                    </span>
                    <Icon className="h-5 w-5 text-champagne-600 lg:mt-6 lg:hidden" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[20px] leading-tight text-navy-900 lg:mt-6">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-anthracite-500">{step.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <Button variant="primary" size="lg" href={waLink(whatsappMessages.general)} external icon={<WhatsAppIcon className="h-5 w-5" />} trailing={<ArrowRight aria-hidden="true" />}>
            {processCopy.cta}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Image avec léger zoom d'apparition                                        */
/* -------------------------------------------------------------------------- */
function RevealImage({ image, sizes }: { image: ImageKey; sizes: string }) {
  return (
    <div className={cn("absolute inset-0")}>
      <Photo image={images[image]} sizes={sizes} className="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] hover:scale-105" />
    </div>
  );
}
