"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Charge les fonctionnalités d'animation de Motion (features « dom ») une seule
 * fois et de manière allégée. Les composants utilisent `m.div`, `m.section`, etc.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
