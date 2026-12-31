import Link from "next/link";
import { FacebookIcon, TikTokIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { footerCopy } from "@/content/sections";
import { site } from "@/content/site";
import { navItems } from "@/content/nav";

export function Footer() {
  const socials = [
    { label: "TikTok", href: site.socials.tiktok, Icon: TikTokIcon },
    { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ivory-50">
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.06]" />
      <Container className="relative pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-[28px] uppercase tracking-[0.12em] text-ivory-50">{site.nameUppercase}</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ivory-200/70">{site.baseline}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ivory-200/70">{site.tagline}</p>

            <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-400">{footerCopy.contactTitle}</p>
            <p className="mt-2 text-[14px] text-ivory-200/70">WhatsApp :</p>
            <a
              href={site.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-display text-[22px] text-ivory-50 underline decoration-champagne-500/40 underline-offset-[6px] transition hover:decoration-champagne-400"
            >
              {site.whatsapp.display}
            </a>

            {socials.length > 0 ? (
              <div className="mt-8">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-400">{footerCopy.socialsTitle}</p>
                <ul className="mt-3 flex gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-ivory-50/15 px-4 py-2 text-[14px] text-ivory-50/85 transition hover:border-champagne-400 hover:text-champagne-300"
                      >
                        <Icon className="h-4 w-4" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <nav aria-label="Navigation de pied de page" className="lg:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-400">{footerCopy.exploreTitle}</p>
            <ul className="mt-4 grid gap-3 text-[15px]">
              {footerCopy.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-2 text-ivory-200/80 transition hover:text-ivory-50">
                    <span aria-hidden="true" className="h-px w-3 bg-champagne-500/60 transition-all duration-300 group-hover:w-5 group-hover:bg-champagne-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-400">Navigation</p>
            <ul className="mt-4 grid gap-3 text-[15px]">
              {navItems.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ivory-200/80 transition hover:text-ivory-50">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory-50/10 pt-6">
          <p className="max-w-3xl text-[12px] leading-relaxed text-ivory-200/55">{footerCopy.disclaimer}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-ivory-200/60">
              © {site.copyrightYear} {site.name}. Tous droits réservés.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              {footerCopy.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ivory-200/60 underline decoration-ivory-50/20 underline-offset-4 transition hover:text-ivory-50">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
