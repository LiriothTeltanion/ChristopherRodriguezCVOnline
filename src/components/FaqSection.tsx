import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { faqItems } from "../data/linkedinProfile";
import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Frequently asked questions as native <details> elements: keyboard and
 * screen-reader support come from the browser, and no script is needed.
 */
export default function FaqSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.faq;
  const whatsappHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;

  return (
    <section id="faq" className="section band-muted py-24" aria-labelledby="faq-title">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={copy.eyebrow} title={copy.title}>
            <p className="lead mt-6">{copy.intro}</p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-8">
            <div className="card p-6">
              <p className="font-display text-lg font-semibold text-[var(--text)]">
                {copy.moreTitle}
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{copy.moreText}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  aria-label={`${t.contact.whatsappOption} ${t.common.externalLinkSr}`}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {t.contact.whatsappOption}
                </a>
                <a href={profile.contact.emailUrl} className="btn btn-secondary">
                  <Mail size={16} aria-hidden="true" />
                  {t.contact.emailOption}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <details className="faq-item group card overflow-hidden" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-semibold text-[var(--text)] [&::-webkit-details-marker]:hidden">
                  {item.question[lang]}
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--highlight)] transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-[var(--text-muted)]">
                  {item.answer[lang]}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
