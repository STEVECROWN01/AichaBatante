import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/content/images";
import { faqCopy, finalCtaCopy } from "@/content/sections";
import { waLink, whatsappMessages } from "@/lib/whatsapp";

/* -------------------------------------------------------------------------- */
/*  FAQ — accordéons interactifs                                              */
/* -------------------------------------------------------------------------- */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory-50 py-16 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading id="faq-title" eyebrow="Questions fréquentes" title={faqCopy.title} lead={faqCopy.lead} />
            <Reveal delay={0.1} className="mt-8">
              <Button variant="outline-dark" href={waLink(whatsappMessages.general)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
                {faqCopy.cta}
              </Button>
            </Reveal>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <Accordion
            items={faqCopy.items.map((item, index) => ({ id: `faq-${index + 1}`, question: item.question, answer: item.answer }))}
            defaultOpenId="faq-1"
          />
        </Reveal>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Appel à l'action final                                                    */
/* -------------------------------------------------------------------------- */
export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-navy-900 py-24 text-ivory-50 sm:py-32 lg:py-36">
      <Image src={images.ctaVilla.src} alt="" fill sizes="100vw" className="object-cover opacity-30" aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy-900/90 via-navy-900/80 to-navy-950" />
      <div aria-hidden="true" className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span aria-hidden="true" className="mx-auto mb-8 block h-px w-16 bg-champagne-500/70" />
          <h2 id="contact-title" className="text-[2.3rem] leading-[1.08] text-ivory-50 sm:text-[3.2rem] lg:text-[3.8rem]">
            {finalCtaCopy.title.split("simple conversation")[0]}
            <em className="text-gradient-champagne italic">simple conversation</em>.
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ivory-200/75">{finalCtaCopy.lead}</p>
          <p className="mt-6 font-display text-[26px] italic text-champagne-200 sm:text-[30px]">{finalCtaCopy.punch}</p>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-ivory-200/70">{finalCtaCopy.body}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center gap-4">
          <Button variant="whatsapp" size="lg" className="sm:h-16 sm:px-10 sm:text-[17px]" href={waLink(whatsappMessages.general)} external icon={<WhatsAppIcon className="h-6 w-6" />} trailing={<ArrowRight aria-hidden="true" />}>
            {finalCtaCopy.cta}
          </Button>
          <p className="text-[13px] italic text-ivory-200/60">{finalCtaCopy.micro}</p>
        </Reveal>
      </Container>
    </section>
  );
}
