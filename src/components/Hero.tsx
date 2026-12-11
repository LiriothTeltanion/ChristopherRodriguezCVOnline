import { motion } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { HeroVisual } from "./HeroVisual";
import { UsaFlagIcon } from "./icons/FlagIcons";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const { t, lang } = useApp();
  const whatsappHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;
  const [leadParagraph, ...otherParagraphs] = t.hero.description;

  return (
    <section
      id="hero"
      className="section hero-backdrop relative overflow-hidden pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28"
      aria-label={t.nav.about}
    >
      {/* Quiet stripe texture on the right edge, purely decorative. */}
      <div
        aria-hidden="true"
        className="stripes-soft pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] opacity-60 [mask-image:linear-gradient(90deg,transparent,black_40%)] lg:block"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="tag mb-6 w-fit gap-2 bg-[var(--bg-elevated)] py-1.5 pr-3.5 pl-2.5 font-semibold text-[var(--text)]"
          >
            <UsaFlagIcon size={18} className="rounded-[2px]" aria-hidden="true" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.05}
            variants={fadeUp}
            className="max-w-[15ch] text-[2.6rem] leading-[1.04] font-semibold text-[var(--text)] sm:text-6xl lg:text-[4.2rem]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.12}
            variants={fadeUp}
            className="gradient-text mt-5 max-w-2xl text-xl font-semibold sm:text-2xl"
          >
            {t.hero.headlineAlt}
          </motion.p>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.18}
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)]"
          >
            {leadParagraph}
          </motion.p>
          {otherParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial="hidden"
              animate="visible"
              custom={0.24 + index * 0.06}
              variants={fadeUp}
              className="mt-4 max-w-2xl leading-relaxed text-[var(--text-muted)]"
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.32}
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#current-teaching" className="btn btn-primary">
              {t.hero.primaryCta}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              {t.hero.secondaryCta}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.hero.whatsappCta} ${t.common.externalLinkSr}`}
              className="btn btn-secondary"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.hero.whatsappCta}
            </a>
          </motion.div>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.38}
            variants={fadeUp}
            className="mt-7 flex items-center gap-2 text-sm text-[var(--text-muted)]"
          >
            <MapPin size={15} aria-hidden="true" className="text-[var(--highlight)]" />
            {profile.location[lang]}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
