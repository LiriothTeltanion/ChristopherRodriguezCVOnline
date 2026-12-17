import { ArrowRight, ArrowDown, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { EditorialImage } from "./EditorialImage";
import { HeroVisual } from "./HeroVisual";

/** The hero links directly to the program finder and the educator biography. */
export default function Hero() {
  const { lang, t } = useApp();
  const es = lang === "es";
  const href = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;
  return (
    <section id="hero" className="editorial-hero hybrid-hero" aria-labelledby="hero-title">
      <div className="hybrid-backdrop" aria-hidden="true"><EditorialImage id="hero-flag" priority decorative sizes="100vw" /></div>
      <div className="container-page hero-layout">
        <div className="hero-story">
          <h1 id="hero-title">{t.hero.headline}</h1>
          <p className="hero-deck">
            {es
              ? "Comunica con confianza. En tu trabajo, en tus viajes, en tu vida."
              : "Find your voice. At work, abroad, and in everyday life."}
          </p>
          <p className="hero-person">
            {es
              ? "Con Christopher Rodríguez, educador de inglés y especialista en ESL con 28 años de experiencia."
              : "With Christopher Rodríguez, English educator and ESL specialist with 28 years of experience."}
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#start-learning">
              {es ? "Encuentra tu programa" : "Find your program"}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="hero-chat" href={href} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              {es ? "Hablemos" : "Let's talk"}
            </a>
          </div>
          <a className="hero-discover" href="#about">
            <ArrowDown size={16} aria-hidden="true" />
            {es ? "Conoce a tu profesor" : "Meet your educator"}
          </a>
        </div>
        <div className="hybrid-credentials"><HeroVisual /></div>
      </div>
      <div className="hero-affiliations container-page">
        <span>{es ? "Actualmente enseña en" : "Currently teaching with"}</span>
        <a href="#current-teaching">IMMERSION</a>
        <a href="#current-teaching">UNET</a>
        <a href="#survival-english">Survival English</a>
        <span>
          {es ? "Venezuela / Colombia / Estados Unidos" : "Venezuela / Colombia / United States"}
        </span>
      </div>
    </section>
  );
}
