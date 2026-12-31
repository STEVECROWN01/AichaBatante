"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Décalage de départ (secondes), pour les apparitions en cascade. */
  delay?: number;
  /** Distance verticale d'apparition en px. */
  y?: number;
  /** Identifiant transmis à l'élément animé (utile pour les ancres). */
  id?: string;
};

/**
 * Apparition progressive au défilement (fade-in + slide-up subtil).
 * L'élément reste visible sans JavaScript et lorsque l'utilisateur préfère réduire les animations.
 */
export function Reveal({ children, className, delay = 0, y = 28, id }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      id={id}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
