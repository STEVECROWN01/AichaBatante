"use client";

import Image from "next/image";
import { ArrowDown, Pause, Play } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { images, type ImageAsset } from "@/content/images";
import { heroCopy } from "@/content/hero";
import { waLink, whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------------------------------------------------------------------
   Mosaïque : photographies réelles du registre (immobilier et véhicules).
   Les photographies de véhicules sont servies depuis le domaine du site (copies locales).
   ------------------------------------------------------------------------- */
const VEHICLE_FILES = {
  jetourX70Plus: "jetour-x70-plus.jpg",
  changanCs55Plus: "changan-cs55-plus.jpg",
  bydAtto3: "byd-atto-3.jpg",
} as const;

const localVehicle = (key: keyof typeof VEHICLE_FILES): ImageAsset => ({
  ...images[key],
  src: `/images/vehicles/${VEHICLE_FILES[key]}`,
});

/** Trois bandes : haut, centre (derrière la scène), bas. */
const ROWS: ImageAsset[][] = [
  [images.immobilierMain, images.residenceLiving, localVehicle("jetourX70Plus"), images.ctaVilla, images.autoSecondary, images.residenceBedroom],
  [images.autoMain, images.residenceBuilding, localVehicle("changanCs55Plus"), images.hero, localVehicle("bydAtto3")],
  [images.residenceBuilding, images.ctaVilla, localVehicle("bydAtto3"), images.immobilierMain, localVehicle("changanCs55Plus"), images.residenceLiving],
];

/** Bords courbés des bandes haute et basse (lentille centrée sur la scène). */
const MASK_TOP = "radial-gradient(ellipse 72% 63% at 50% 10%, #000 98.5%, transparent 100%)";
const MASK_BOTTOM = "radial-gradient(ellipse 78% 72% at 50% 90%, #000 98.5%, transparent 100%)";

type RowProps = {
  items: ImageAsset[];
  direction: "left" | "right";
  paused: boolean;
  mask?: string;
  className?: string;
  tileClassName?: string;
};

/** Bande de photographies qui glisse lentement ; la liste est dupliquée pour une boucle continue. */
function MarqueeRow({ items, direction, paused, mask, className, tileClassName }: RowProps) {
  const loop = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden", className)} style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}>
      <ul
        className={cn(
          "flex h-full w-max will-change-transform",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right",
          paused && "[animation-play-state:paused]",
        )}
      >
        {loop.map((image, index) => (
          <li key={index} className={cn("relative mr-4 h-full shrink-0 overflow-hidden rounded-[20px]", tileClassName)}>
            <Image src={image.src} alt="" fill loading="eager" sizes="(min-width: 1024px) 380px, 40vw" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Hero « scène éditoriale » : mosaïque de photographies en mouvement sur fond ivoire,
 * scène centrale dépolie (libellé, titre, textes d'accueil, actions), commande de pause.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();
  // Le fragment mis en valeur reste solidaire du mot qui le précède (espace insécable).
  const [titleBefore, titleAfter] = heroCopy.title.split(heroCopy.titleAccent);
  const titleStart = titleBefore.replace(/ $/, "\u00a0");
  const titleEnd = titleAfter ?? "";
  const [paused, setPaused] = useState(false);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
  };
  const item = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  };

  return (
    <section id="accueil" className="relative isolate overflow-hidden border-b border-navy-900/10 bg-ivory-50 pt-[64px] lg:pt-[80px]">
      {/* Mosaïque plein cadre, coins arrondis */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[64px] grid grid-rows-[0.86fr_1fr_0.86fr] gap-4 overflow-hidden lg:top-[80px] lg:grid-rows-[0.6fr_1.15fr_0.6fr]"
        style={{ borderRadius: "min(7vw, 128px)" }}
      >
        <MarqueeRow
          items={ROWS[0]}
          direction="left"
          paused={paused}
          mask={MASK_TOP}
          tileClassName="w-[38vw] sm:w-[clamp(200px,22vw,340px)]"
        />
        <MarqueeRow
          items={ROWS[1]}
          direction="right"
          paused={paused}
          tileClassName="w-[42vw] sm:w-[clamp(230px,26vw,400px)]"
        />
        <MarqueeRow
          items={ROWS[2]}
          direction="left"
          paused={paused}
          mask={MASK_BOTTOM}
          tileClassName="w-[38vw] sm:w-[clamp(200px,22vw,340px)]"
        />
      </div>

      {/* Commande de pause du défilement */}
      {!reduceMotion ? (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "Relancer le défilement des photographies" : "Mettre en pause le défilement des photographies"}
          className="absolute bottom-5 right-5 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-ivory-50 text-navy-900 shadow-card ring-1 ring-navy-900/10 transition hover:bg-white sm:bottom-6 sm:right-6"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-5 w-5" aria-hidden="true" />}
        </button>
      ) : null}

      {/* Scène centrale dépolie */}
      <div className="relative z-10 flex min-h-[calc(100svh-64px)] items-center justify-center px-3 py-12 sm:px-6 lg:min-h-[calc(100svh-80px)]">
        <m.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-[664px] rounded-[36px] border border-ivory-50/70 bg-ivory-50/70 px-5 py-8 text-center shadow-[0_30px_80px_-40px_rgb(11_26_51/0.25)] backdrop-blur-[22px] sm:rounded-[28px] sm:px-9 sm:py-9"
        >
          <m.p variants={item} className="inline-flex items-center gap-3 text-[13px] font-medium leading-normal text-champagne-600 sm:gap-4 sm:text-[14px]">
            <span aria-hidden="true" className="h-px w-5 bg-champagne-600/50 sm:w-8" />
            Immobilier · Automobile · Burkina Faso
            <span aria-hidden="true" className="h-px w-5 bg-champagne-600/50 sm:w-8" />
          </m.p>

          <m.h1
            variants={item}
            className="mt-4 font-display text-[2.45rem] leading-[0.96] tracking-[-0.03em] text-navy-900 min-[400px]:text-[2.6rem] sm:text-[3.3rem] lg:text-[clamp(3.2rem,4.6vw,4.25rem)] lg:leading-[0.92]"
          >
            {titleStart}
            <em className="text-champagne-600">{heroCopy.titleAccent}</em>
            {titleEnd}
          </m.h1>

          <m.p variants={item} className="mt-4 font-display text-[20px] italic leading-snug text-navy-900 sm:text-[21px]">
            {heroCopy.lead}
          </m.p>

          <m.p variants={item} className="mx-auto mt-3 max-w-[34rem] text-[15px] leading-[1.6] text-anthracite-500 sm:text-[16px]">
            {heroCopy.intro}
          </m.p>

          <m.div variants={item} className="mt-7 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6">
            <Button variant="ink" href="#activites" trailing={<ArrowDown aria-hidden="true" />}>
              {heroCopy.ctaPrimary}
            </Button>
            <a
              href={waLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-navy-900 underline decoration-navy-900/30 underline-offset-[6px] transition hover:decoration-navy-900"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {heroCopy.ctaSecondary}
            </a>
          </m.div>

          <m.p variants={item} className="mx-auto mt-7 max-w-[30rem] text-[14px] leading-relaxed text-anthracite-500/90">
            {heroCopy.personality}
          </m.p>

          <m.p
            variants={item}
            className="mt-3 text-[12px] font-semibold uppercase leading-normal tracking-[0.2em] text-navy-900/60"
          >
            {heroCopy.location}
          </m.p>
        </m.div>
      </div>
    </section>
  );
}
