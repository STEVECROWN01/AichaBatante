import { ArrowUpRight, Building2, Compass, Globe, MessageCircle, Quote, ShieldCheck, Target } from "lucide-react";
import type { ComponentType } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { PortraitSlot } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { credibilityCopy, introCopy } from "@/content/hero";
import { aboutCopy, whyCopy } from "@/content/about";
import { testimonialsCopy } from "@/content/sections";
import { site } from "@/content/site";
import { waLink, whatsappMessages } from "@/lib/whatsapp";

const iconMap: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  building: Building2,
  message: MessageCircle,
  globe: Globe,
  target: Target,
  compass: Compass,
  shield: ShieldCheck,
};

/* -------------------------------------------------------------------------- */
/*  Crédibilité — chiffres publics de la marque (source indiquée)             */
/* -------------------------------------------------------------------------- */
export function Credibility() {
  return (
    <section aria-label="Chiffres clés" className="relative border-b border-navy-900/10 bg-ivory-50">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {credibilityCopy.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={[
                "py-7 pr-4 sm:py-10 sm:pr-8",
                index % 2 === 1 ? "pl-4 sm:pl-8 border-l border-navy-900/10" : "",
                index >= 2 ? "border-t border-navy-900/10 lg:border-t-0" : "",
                index >= 1 ? "lg:border-l lg:border-navy-900/10" : "",
              ].join(" ")}
            >
              <Reveal delay={index * 0.08} className="flex h-full flex-col">
                <dd className="font-display text-[2.6rem] leading-none text-navy-900 sm:text-[3.2rem] lg:text-[3.4rem]">
                  {stat.value}
                </dd>
                <dt className="mt-3 max-w-[16rem] text-[14px] leading-snug text-anthracite-500">{stat.label}</dt>
                {stat.source ? (
                  <a
                    href={stat.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1 text-[12px] font-medium text-champagne-600 underline decoration-champagne-500/40 underline-offset-4 transition hover:text-navy-900"
                  >
                    Source
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="mt-3 h-[18px]" aria-hidden="true" />
                )}
              </Reveal>
            </div>
          ))}
        </dl>
        <p className="pb-5 text-[12px] text-anthracite-400">{credibilityCopy.note}</p>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Introduction — Qui sommes-nous ?                                          */
/* -------------------------------------------------------------------------- */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="relative bg-ivory-100 py-16 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading id="intro-title" eyebrow="Qui sommes-nous ?" title={introCopy.title} />
        </Reveal>

        <div className="space-y-7 text-[17px] leading-relaxed text-anthracite-700 lg:col-span-7 lg:pt-14">
          <Reveal>
            <p className="font-display text-[22px] leading-snug text-navy-900 sm:text-[26px]">{introCopy.questions}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[20px] font-semibold text-navy-900">{introCopy.answer}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p>{introCopy.profile}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p>{introCopy.purpose}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <blockquote className="border-l-2 border-champagne-500 pl-6 font-display text-[22px] italic leading-snug text-navy-900 sm:text-[26px]">
              {introCopy.motto}
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pourquoi nous contacter ?                                                 */
/* -------------------------------------------------------------------------- */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-ivory-50 py-16 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading id="why-title" eyebrow="Pourquoi nous contacter ?" title={whyCopy.title} lead={whyCopy.lead} />
            <Reveal delay={0.1}>
              <p className="mt-4 text-[16px] text-anthracite-500">{whyCopy.leadEnd}</p>
            </Reveal>
          </Reveal>
        </div>

        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
          {whyCopy.principles.map((principle, index) => {
            const Icon = iconMap[principle.icon] ?? ShieldCheck;
            return (
              <li key={principle.title}>
                <Reveal delay={index * 0.08} className="group h-full border-t border-navy-900/15 pt-6">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-champagne-300 transition-colors duration-300 group-hover:bg-champagne-500 group-hover:text-navy-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-[44px] leading-none text-champagne-500/80">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-[24px] leading-tight text-navy-900">{principle.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-anthracite-500">{principle.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  À propos — l'univers personnel                                            */
/* -------------------------------------------------------------------------- */
export function About() {
  const universeUrl = site.socials.tiktok || site.socials.facebook || "";
  return (
    <section id="a-propos" aria-labelledby="about-title" className="relative overflow-hidden bg-navy-950 py-20 text-ivory-50 sm:py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full bg-navy-700/40 blur-[140px]" />
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]" />

      <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[32px] border border-champagne-500/25" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <PortraitSlot variant="panel" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-4">
          <Reveal>
            <SectionHeading id="about-title" eyebrow={aboutCopy.eyebrow} tone="dark" title={aboutCopy.title} />
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-champagne-500 pl-6 font-display text-[24px] italic leading-snug text-champagne-200 sm:text-[30px]">
              {aboutCopy.pullQuote}
            </blockquote>
          </Reveal>

          <div className="mt-8 space-y-5 max-w-2xl text-[16px] leading-relaxed text-ivory-200/75">
            {aboutCopy.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.12 + index * 0.06}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24}>
            <figure className="mt-8 max-w-2xl border-l-2 border-champagne-500 pl-6">
              <blockquote className="font-display text-[22px] italic leading-snug text-balance text-champagne-200 sm:text-[28px]">
                « {aboutCopy.signature.quote} »
              </blockquote>
              <figcaption className="mt-2 text-[13px] text-ivory-200/60">
                —{" "}
                <a href={aboutCopy.signature.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ivory-50/25 underline-offset-4 transition hover:text-ivory-50">
                  {aboutCopy.signature.source}
                </a>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            {universeUrl ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="champagne" href={universeUrl} external>
                  {aboutCopy.cta}
                </Button>
                <p className="text-[13px] text-ivory-200/55">Retrouvez ses prises de parole et ses initiatives sur ses réseaux officiels.</p>
              </div>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Preuves sociales — déclarations publiques réelles + témoignages clients    */
/* -------------------------------------------------------------------------- */
export function Testimonials() {
  const { items } = testimonialsCopy;
  return (
    <section id="temoignages" aria-labelledby="testimonials-title" className="bg-ivory-100 py-16 sm:py-24 lg:py-32">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="testimonials-title"
            align="center"
            eyebrow={testimonialsCopy.quotesTitle}
            title={testimonialsCopy.title}
            lead={testimonialsCopy.lead}
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonialsCopy.publicQuotes.map((item, index) => (
            <li key={item.url}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-navy-900/10 bg-ivory-50 p-7 shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lift">
                  <Quote className="h-7 w-7 text-champagne-500" aria-hidden="true" />
                  <blockquote className="mt-5 font-display text-[22px] leading-snug text-navy-900 sm:text-[24px]">
                    « {item.quote} »
                  </blockquote>
                  <footer className="mt-auto flex items-end justify-between gap-4 pt-7">
                    <div>
                      <p className="text-[14px] font-semibold text-navy-900">{item.author}</p>
                      <p className="text-[13px] text-anthracite-500">{item.kind}</p>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-champagne-600 underline decoration-champagne-500/40 underline-offset-4 transition hover:text-navy-900"
                    >
                      Voir la publication
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={0.1}>
          <p className="mt-5 text-center text-[12px] italic text-anthracite-400">{testimonialsCopy.quotesNote}</p>
        </Reveal>

        {items.length > 0 ? (
          <>
            <Reveal className="mt-20 max-w-3xl">
              <h3 className="text-[28px] text-navy-900 sm:text-[34px]">{testimonialsCopy.customersTitle}</h3>
              <p className="mt-3 text-[16px] text-anthracite-500">{testimonialsCopy.intro}</p>
            </Reveal>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {items.map((testimonial, index) => (
                <li key={index}>
                  <Reveal delay={index * 0.08} className="h-full rounded-3xl border border-navy-900/10 bg-ivory-50 p-7 shadow-card">
                    <Quote className="h-7 w-7 text-champagne-500" aria-hidden="true" />
                    <blockquote className="mt-4 text-[16px] leading-relaxed text-anthracite-700">« {testimonial.quote} »</blockquote>
                    <footer className="mt-6 flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-[13px] font-semibold text-champagne-300">{testimonial.initials}</span>
                      <div>
                        <p className="text-[14px] font-semibold text-navy-900">{testimonial.name}</p>
                        {testimonial.context ? <p className="text-[13px] text-anthracite-500">{testimonial.context}</p> : null}
                      </div>
                    </footer>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={0.1}>
              <p className="mt-6 text-center text-[13px] italic text-anthracite-500">{testimonialsCopy.disclaimer}</p>
            </Reveal>
          </>
        ) : null}

        <Reveal delay={0.15} className="mt-12 flex justify-center">
          <Button variant="primary" size="lg" href={waLink(whatsappMessages.general)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
            {testimonialsCopy.cta}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
