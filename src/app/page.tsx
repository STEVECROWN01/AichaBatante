import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { About, Credibility, Intro, Testimonials, WhyUs } from "@/components/sections/Sections";
import { Activities, Automobile, Immobilier, Process } from "@/components/sections/Activities";
import { Faq, FinalCta } from "@/components/sections/Conversion";

/**
 * Page d'accueil — structure éditoriale du copywriting (sections 01 à 09),
 * suivie du pied de page (section 10).
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Credibility />
        <Intro />
        <Activities />
        <Immobilier />
        <Automobile />
        <WhyUs />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
