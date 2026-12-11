import { Quote, Radio } from "lucide-react";
import { useApp } from "../context/AppContext";
import { institutionNames, testimonials } from "../data/portfolio";
import { profile } from "../data/profile";
import { Reveal } from "./Reveal";

/**
 * Social proof that can be checked: the institutions in Christopher's
 * history, his public WhatsApp channel and, once real ones exist, attributed
 * testimonials. The testimonial grid stays hidden while the list is empty.
 */
export default function TrustStrip() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.trust;

  return (
    <section
      className="trust-strip relative border-y border-[var(--border)] py-12"
      aria-labelledby="trust-title"
    >
      <div className="container-page">
        <Reveal>
          <h2
            id="trust-title"
            className="text-center text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase"
          >
            {copy.title}
          </h2>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {institutionNames.map((name) => (
              <li
                key={name}
                className="font-display text-lg font-semibold whitespace-nowrap text-[var(--text)] opacity-80 sm:text-xl"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <a
            href={profile.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] shadow-sm transition-colors hover:border-[#25d366]"
            aria-label={`${copy.channelCta} ${t.common.externalLinkSr}`}
          >
            <Radio size={16} aria-hidden="true" className="text-[#1a9e4b]" />
            {copy.channelCta}
          </a>
        </Reveal>

        {testimonials.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <li key={item.id} className="card p-7">
                <Quote size={22} aria-hidden="true" className="text-[var(--highlight)]" />
                <blockquote className="mt-4 leading-relaxed text-[var(--text)]">
                  {item.quote[lang]}
                </blockquote>
                <p className="mt-4 font-semibold text-[var(--text)]">{item.name}</p>
                <p className="text-sm text-[var(--text-muted)]">{item.context[lang]}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
