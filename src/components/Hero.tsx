import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { EditorialImage } from "./EditorialImage";
import { HeroVisual } from "./HeroVisual";
import { UsaFlagIcon } from "./icons/FlagIcons";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const { t, lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);

  const whatsappHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;
  const [leadParagraph, ...otherParagraphs] = t.hero.description;

  return (
    <section
      ref={ref}
      id="hero"
      className="hero-photo section relative isolate overflow-hidden pt-14 pb-24 sm:pt-20 lg:pt-24 lg:pb-32"
      aria-label={t.nav.about}
    >
      {/* Editorial flag photograph with a slow parallax drift. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={reduceMotion ? undefined : { y: photoY, scale: photoScale }}
      >
        <EditorialImage
          id="hero-flag"
          decorative
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[30%_center]"
        />
      </motion.div>
      {/* Navy veil keeps the text readable on any part of the photo. */}
      <div aria-hidden="true" className="hero-veil absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-[linear-gradient(90deg,var(--flag-navy)_0_34%,var(--flag-white)_34%_36%,var(--flag-red)_36%_100%)]"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1.5 pr-3.5 pl-2.5 text-sm font-semibold text-white backdrop-blur-md"
          >
            <UsaFlagIcon size={18} className="rounded-[2px]" aria-hidden="true" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.06}
            variants={fadeUp}
            className="max-w-[15ch] text-[2.7rem] leading-[1.03] font-semibold text-white sm:text-6xl lg:text-[4.4rem]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.14}
            variants={fadeUp}
            className="mt-5 max-w-2xl font-display text-xl font-semibold text-[var(--highlight-on-ink)] italic sm:text-2xl"
          >
            {t.hero.headlineAlt}
          </motion.p>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.2}
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90"
          >
            {leadParagraph}
          </motion.p>
          {otherParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial="hidden"
              animate="visible"
              custom={0.26 + index * 0.06}
              variants={fadeUp}
              className="mt-4 max-w-2xl leading-relaxed text-white/75"
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.34}
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#start-learning" className="btn btn-primary">
              {t.premium.startCta}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#current-teaching" className="btn btn-on-ink">
              {t.hero.primaryCta}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.hero.whatsappCta} ${t.common.externalLinkSr}`}
              className="btn btn-on-ink"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.hero.whatsappCta}
            </a>
          </motion.div>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.4}
            variants={fadeUp}
            className="mt-7 flex items-center gap-2 text-sm text-white/75"
          >
            <MapPin size={15} aria-hidden="true" className="text-[var(--highlight-on-ink)]" />
            {profile.location[lang]}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
