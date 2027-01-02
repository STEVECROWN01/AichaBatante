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

/**
 * En-tête fixe : barre ivoire en tête de page (liens à gauche, nom de marque centré,
 * actions à droite), puis bleu nuit flouté dès le défilement.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("accueil");
  const [menuOpen, setMenuOpen] = useState(false);
  const { openRequest } = useRequest();
  const dark = scrolled || menuOpen;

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
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
          dark
            ? "border-ivory-50/10 bg-navy-950/85 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.5)] backdrop-blur-md"
            : "border-navy-900/10 bg-ivory-50",
        )}
      >
        <Container className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3 lg:gap-4 lg:py-5">
          <div className="flex items-center">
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
                      dark
                        ? active
                          ? "text-ivory-50"
                          : "text-ivory-50/70 hover:text-ivory-50"
                        : active
                          ? "text-navy-900"
                          : "text-navy-900/70 hover:text-navy-900",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-champagne-500 transition-all duration-500 ease-[var(--ease-out-expo)]",
                        active ? "w-full" : "w-0",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className={cn(
                "grid h-11 w-11 cursor-pointer place-items-center rounded-full border transition lg:hidden",
                dark
                  ? "border-ivory-50/20 text-ivory-50 hover:border-ivory-50/60"
                  : "border-navy-900/20 text-navy-900 hover:border-navy-900/60",
              )}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          <Link
            href="/#accueil"
            onClick={() => setMenuOpen(false)}
            className={cn(
              "justify-self-center whitespace-nowrap font-display text-[15px] uppercase leading-none tracking-[0.1em] transition-colors duration-500 sm:text-[19px] lg:text-[24px] lg:tracking-[0.12em]",
              dark ? "text-ivory-50" : "text-navy-900",
            )}
          >
            {site.nameUppercase}
            <span className="sr-only"> — Accueil</span>
          </Link>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <a
              href={waLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Contacter ${site.name} sur WhatsApp`}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full transition",
                dark
                  ? "text-ivory-50/80 hover:bg-ivory-50/10 hover:text-ivory-50"
                  : "text-navy-900/80 hover:bg-navy-900/5 hover:text-navy-900",
              )}
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <div className="hidden sm:block">
              <Button
                variant={dark ? "champagne" : "ink"}
                size="sm"
                onClick={() => openRequest()}
                ariaLabel="Faire une demande"
              >
                {headerCta}
              </Button>
            </div>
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
