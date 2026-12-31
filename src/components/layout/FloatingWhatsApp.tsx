"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { waLink, whatsappMessages } from "@/lib/whatsapp";

/** Raccourci WhatsApp discret, affiché après le hero. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <m.a
          key="floating-wa"
          href={waLink(whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contacter ${site.name} sur WhatsApp`}
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-lift transition-colors hover:bg-accent-600 sm:bottom-6 sm:right-6"
        >
          <WhatsAppIcon className="h-7 w-7" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent-500/30 [animation-duration:2.4s]" />
        </m.a>
      ) : null}
    </AnimatePresence>
  );
}
