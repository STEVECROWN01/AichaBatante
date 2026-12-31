"use client";

import Image from "next/image";
import { ArrowDown, Building2, Car } from "lucide-react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { images } from "@/content/images";
import { heroCopy } from "@/content/hero";
import { site } from "@/content/site";
import { waLink, whatsappMessages } from "@/lib/whatsapp";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Hero : première impression, apparition progressive et parallaxe discret sur la photographie. */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Parallaxe léger : la photographie glisse moins vite que le défilement.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
  };
  const item = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  };

  return (
    <section id="accueil" ref={ref} className="relative overflow-hidden bg-navy-950 text-ivory-50">
      {/* Halo champagne et grain, discrets */}
      <m.div
        aria-hidden="true"
        style={{ y: reduceMotion ? 0 : glowY }}
        className="pointer-events-none absolute -right-40 -top-56 h-[720px] w-[720px] rounded-full bg-champagne-500/[0.14] blur-[160px]"
      />
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]" />

      <Container className="relative grid items-center gap-12 pb-20 pt-28 sm:pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-36">
        <m.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
          <m.div variants={item}>
            <Eyebrow tone="dark">Immobilier · Automobile · Burkina Faso</Eyebrow>
          </m.div>

          <m.h1 variants={item} className="mt-6 text-[2.7rem] leading-[1.04] text-ivory-50 sm:text-[3.6rem] lg:text-[4.3rem] xl:text-[4.8rem]">
            {heroCopy.title.split(heroCopy.titleAccent)[0]}
            <em className="text-gradient-champagne italic">{heroCopy.titleAccent}</em>
            {heroCopy.title.split(heroCopy.titleAccent)[1]}
          </m.h1>

          <m.p variants={item} className="mt-6 font-display text-[22px] italic leading-snug text-champagne-200/90 sm:text-2xl">
            {heroCopy.lead}
          </m.p>
          <m.p variants={item} className="mt-4 max-w-xl text-[17px] leading-relaxed text-ivory-200/75">
            {heroCopy.intro}
          </m.p>

          <m.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button variant="champagne" size="lg" href="#activites" icon={<ArrowDown className="h-4 w-4" />}>
              {heroCopy.ctaPrimary}
            </Button>
            <Button
              variant="outline-light"
              size="lg"
              href={waLink(whatsappMessages.general)}
              external
              icon={<WhatsAppIcon className="h-5 w-5" />}
            >
              {heroCopy.ctaSecondary}
            </Button>
          </m.div>

          <m.p variants={item} className="mt-6 max-w-xl text-[14px] leading-relaxed text-ivory-200/55">
            {heroCopy.personality}
          </m.p>

          <m.p variants={item} className="mt-8 inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-ivory-200/60">
            <span aria-hidden="true" className="h-px w-8 bg-champagne-500/70" />
            {heroCopy.location}
          </m.p>
        </m.div>

        {/* Composition photographique */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          className="relative lg:col-span-5"
        >
          <div aria-hidden="true" className="absolute -inset-3 -z-10 translate-x-4 translate-y-4 rounded-[32px] border border-champagne-500/25 lg:translate-x-6 lg:translate-y-6" />
          <m.div
            style={reduceMotion ? undefined : { y: imageY }}
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] lg:-mr-12 lg:aspect-[4/5] lg:rounded-r-none"
          >
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              priority
              quality={78}
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/0 to-navy-950/0" />
          </m.div>

          {/* Carte d'identité avec emplacement du portrait */}
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-ivory-50/10 bg-navy-900/92 px-4 py-3 shadow-lift backdrop-blur-md sm:-left-6">
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Monogram className="h-full w-full border-ivory-50/50 text-xl" />
            </div>
            <div className="leading-tight">
              <p className="text-[14px] font-semibold text-ivory-50">{site.name}</p>
              <p className="text-[12px] text-ivory-200/65">Entrepreneure · Créatrice de contenu</p>
            </div>
          </div>

          {/* Les deux pôles */}
          <ul className="absolute right-4 top-4 flex flex-wrap justify-end gap-2 lg:right-auto lg:-left-6 lg:top-6 lg:flex-col lg:items-start">
            <li className="inline-flex items-center gap-2 rounded-full border border-ivory-50/15 bg-navy-950/70 px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory-50 backdrop-blur-md">
              <Building2 className="h-3.5 w-3.5 text-champagne-400" aria-hidden="true" />
              Immobilier
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-ivory-50/15 bg-navy-950/70 px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory-50 backdrop-blur-md">
              <Car className="h-3.5 w-3.5 text-champagne-400" aria-hidden="true" />
              Automobile
            </li>
          </ul>
        </m.div>
      </Container>
    </section>
  );
}
