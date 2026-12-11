import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { AppProvider, useApp } from "./context/AppContext";
import { languageUrls, seo } from "./data/seo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import CurrentTeachingSection from "./components/CurrentTeachingSection";
import ProfessionalEcosystem from "./components/ProfessionalEcosystem";
import ExperienceTimeline from "./components/ExperienceTimeline";
import InternationalExperience from "./components/InternationalExperience";
import SurvivalEnglishSection from "./components/SurvivalEnglishSection";
import ServicesSection from "./components/ServicesSection";
import TeachingPhilosophy from "./components/TeachingPhilosophy";
import StatsSection from "./components/StatsSection";
import ContactSection from "./components/ContactSection";
import StartLearningSection from "./components/StartLearningSection";
import { PhotoBand } from "./components/PhotoBand";
import AudienceSection from "./components/AudienceSection";
import MethodSection from "./components/MethodSection";
import CredentialsSection from "./components/CredentialsSection";
import FaqSection from "./components/FaqSection";
import PortfolioSection from "./components/PortfolioSection";
import BooksSection from "./components/BooksSection";
import TrustStrip from "./components/TrustStrip";
import MottoMarquee from "./components/MottoMarquee";
import Footer from "./components/Footer";
import StructuredData from "./components/StructuredData";

function DocumentMeta() {
  const { lang } = useApp();

  useEffect(() => {
    document.title = seo.pageTitle[lang];

    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", seo.metaDescription[lang]);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    ogDescription?.setAttribute("content", seo.ogDescription[lang]);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute("content", seo.pageTitle[lang]);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    twitterTitle?.setAttribute("content", seo.pageTitle[lang]);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    twitterDescription?.setAttribute("content", seo.metaDescription[lang]);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    ogLocale?.setAttribute("content", lang === "en" ? "en_US" : "es_ES");

    const ogLocaleAlternate = document.querySelector('meta[property="og:locale:alternate"]');
    ogLocaleAlternate?.setAttribute("content", lang === "en" ? "es_ES" : "en_US");

    // Each language is its own page for search engines, so the canonical
    // link and og:url follow the active language.
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", languageUrls[lang]);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", languageUrls[lang]);

    const keywords = document.querySelector('meta[name="keywords"]');
    keywords?.setAttribute("content", seo.keywords[lang].join(", "));
  }, [lang]);

  return null;
}

function AppShell() {
  const { t } = useApp();
  const bands = t.premium.bands;

  return (
    <>
      <DocumentMeta />
      <StructuredData />
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <AboutSection />
        <PhotoBand image="library" eyebrow={bands.library.eyebrow} line={bands.library.line} />
        <CurrentTeachingSection />
        <AudienceSection />
        <MethodSection />
        <StartLearningSection />
        <MottoMarquee />
        <PortfolioSection />
        <BooksSection />
        <ProfessionalEcosystem />
        <ExperienceTimeline />
        <PhotoBand
          image="travel"
          eyebrow={bands.travel.eyebrow}
          line={bands.travel.line}
          align="end"
        />
        <InternationalExperience />
        <CredentialsSection />
        <SurvivalEnglishSection />
        <ServicesSection />
        <PhotoBand image="papers" eyebrow={bands.papers.eyebrow} line={bands.papers.line} />
        <TeachingPhilosophy />
        <StatsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </AppProvider>
  );
}
