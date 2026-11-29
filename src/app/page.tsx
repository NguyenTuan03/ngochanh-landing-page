import { About } from "@/components/sections/About";
import { Clients } from "@/components/sections/Clients";
import { Construction } from "@/components/sections/Construction";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Repair } from "@/components/sections/Repair";
import { SectionId } from "@/constants/enums";
import { buildStructuredData } from "@/lib/structured-data";
import { toJsonLd } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildStructuredData()) }} />
      <Header />
      <main id={SectionId.Main} tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Repair />
        <Construction />
        <Clients />
        <CtaBand />
        <Projects />
        {/* Testimonials: bật lại khi có nhận xét thật của khách (taste-skill: không dùng nhận xét bịa). */}
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
