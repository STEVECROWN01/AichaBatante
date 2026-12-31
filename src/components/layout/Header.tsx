"use client";

import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { useRequest } from "@/components/providers/RequestProvider";
import { headerCta, navItems, sectionIds } from "@/content/nav";
import { site } from "@/content/site";
import { waLink, whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** En-tête fixe : transparent sur le hero, puis bleu nuit flouté au défilement. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("accueil");
  const [menuOpen, setMenuOpen] = useState(false);
  const { openRequest } = useRequest();

  // État « défilé »
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section active (surlignage du lien de navigation)
  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-champagne-400 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy-950"
      >
        Aller au contenu
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)]",
          scrolled || menuOpen
            ? "border-b border-ivory-50/10 bg-navy-950/85 py-3 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.5)] backdrop-blur-md"
            : "border-b border-transparent py-5",
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <Link href="/#accueil" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-champagne-500/70 whitespace-nowrap font-display text-[17px] leading-none text-champagne-300 transition-colors duration-300 group-hover:bg-champagne-500/10"
            >
              A<span className="italic">ï</span>
            </span>
            <span className="flex flex-col leading-none sm:flex-row sm:items-baseline sm:gap-2">
              <span className="font-display text-[20px] italic text-ivory-50">Aïcha</span>
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-champagne-300 sm:text-[12px]">la Battante</span>
            </span>
            <span className="sr-only">— Accueil</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              const id = item.href.split("#")[1];
              const active = activeId === id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative py-2 text-[14px] font-medium transition-colors duration-300",
                    active ? "text-ivory-50" : "text-ivory-50/70 hover:text-ivory-50",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px bg-champagne-400 transition-all duration-500 ease-[var(--ease-out-expo)]",
                      active ? "w-full" : "w-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button variant="champagne" size="sm" onClick={() => openRequest()} ariaLabel="Faire une demande">
                {headerCta}
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-ivory-50/20 text-ivory-50 transition hover:border-ivory-50/60 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <MobileMenu activeId={activeId} onClose={() => setMenuOpen(false)} onRequest={() => { setMenuOpen(false); openRequest(); }} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ activeId, onClose, onRequest }: { activeId: string; onClose: () => void; onRequest: () => void }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const socials = [
    { label: "TikTok", href: site.socials.tiktok, Icon: TikTokIcon },
    { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  ].filter((s) => s.href);

  return (
    <m.div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navigation"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 flex flex-col bg-navy-950 lg:hidden"
    >
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.07]" />
      <Container className="flex flex-1 flex-col pt-28 pb-8">
        <nav aria-label="Navigation mobile" className="flex flex-1 flex-col gap-1">
          {navItems.map((item, index) => {
            const id = item.href.split("#")[1];
            const active = activeId === id;
            return (
              <m.div
                key={item.href}
                initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.05 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "flex items-baseline justify-between border-b border-ivory-50/10 py-4 font-display text-[34px] leading-none transition-colors",
                    active ? "text-champagne-300" : "text-ivory-50",
                  )}
                >
                  <span>{item.label}</span>
                  <span className="text-[12px] font-semibold tracking-[0.2em] text-ivory-50/40">0{index + 1}</span>
                </Link>
              </m.div>
            );
          })}
        </nav>

        <div className="mt-8 flex flex-col gap-3">
          <Button variant="champagne" size="lg" onClick={onRequest}>
            {headerCta}
          </Button>
          <Button variant="outline-light" size="lg" href={waLink(whatsappMessages.general)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
            Nous contacter sur WhatsApp
          </Button>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-ivory-50/10 pt-6">
          <a href={`tel:+${site.whatsapp.e164}`} className="text-[14px] font-medium text-ivory-50/80 hover:text-ivory-50">
            {site.whatsapp.display}
          </a>
          <div className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} sur ${label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory-50/15 text-ivory-50/80 transition hover:border-champagne-400 hover:text-champagne-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </m.div>
  );
}
