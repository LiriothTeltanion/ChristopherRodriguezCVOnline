import { BookOpen, MapPin } from "lucide-react";
import { useApp } from "../context/AppContext";
import { publications } from "../data/publications";
import { profile } from "../data/profile";
import { LinkedinIcon } from "./icons/BrandIcons";
import { ColombiaFlagIcon, UsaFlagIcon, VenezuelaFlagIcon } from "./icons/FlagIcons";
import { SectionHeading } from "./SectionHeading";

export default function AboutSection() {
  const { t, lang } = useApp();
  const [lead, ...rest] = t.about.biography;
  const countries = t.internationalExperience.countries;

  return (
    <section id="about" className="section container-page py-24" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow={t.eyebrows.about} title={t.about.title} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
        <div>
          <p className="font-display text-2xl leading-snug font-medium text-[var(--text)] sm:text-[1.7rem]">
            {lead}
          </p>
          <div className="mt-6 space-y-4 border-l-2 border-[var(--border)] pl-6">
            {rest.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-[var(--text-muted)]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside className="flex h-fit flex-col gap-5 lg:sticky lg:top-28">
          <div className="card card-ribbon p-6">
            <p className="font-display text-xl font-semibold text-[var(--text)]">
              {profile.displayName}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--highlight)]">
              {profile.primaryTitle[lang]}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <MapPin size={15} aria-hidden="true" />
              {profile.location[lang]}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.internationalExperience.title}>
              <li className="tag">
                <VenezuelaFlagIcon size={16} className="rounded-[2px]" aria-hidden="true" />
                {countries.venezuela.name}
              </li>
              <li className="tag">
                <ColombiaFlagIcon size={16} className="rounded-[2px]" aria-hidden="true" />
                {countries.colombia.name}
              </li>
              <li className="tag">
                <UsaFlagIcon size={16} className="rounded-[2px]" aria-hidden="true" />
                {countries.unitedStates.name}
              </li>
            </ul>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.about.linkedinAriaLabel} ${t.common.externalLinkSr}`}
              className="btn btn-navy mt-5 w-full"
            >
              <LinkedinIcon size={16} aria-hidden="true" />
              {t.about.linkedinCta}
            </a>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 text-[var(--highlight)]">
              <BookOpen size={20} aria-hidden="true" />
              <h3 className="font-semibold text-[var(--text)]">{t.about.publicationsTitle}</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {publications.map((publication) => (
                <li key={publication.id} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[var(--flag-red)] to-[var(--flag-navy)]"
                  />
                  <span>
                    <span className="block font-display font-medium text-[var(--text)] italic">
                      “{publication.title}”
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">
                      {publication.type[lang]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
