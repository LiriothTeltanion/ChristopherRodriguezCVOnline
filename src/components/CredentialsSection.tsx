import { Award, GraduationCap, Languages, Mic, School } from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  beyondTheClassroom,
  credentials,
  languageSkills,
  linkedinAudience,
  linkedinLastReviewed,
  northCarolinaSchools,
} from "../data/linkedinProfile";
import { profile } from "../data/profile";
import { EditorialImage } from "./EditorialImage";
import { LinkedinIcon } from "./icons/BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function formatReviewDate(iso: string, lang: "en" | "es") {
  const date = new Date(`${iso}T12:00:00`);
  return date.toLocaleDateString(lang === "en" ? "en-US" : "es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatCount(value: number, lang: "en" | "es") {
  // Spanish style guides group four-digit figures too (1.200), which the
  // built-in es-ES formatter skips, so the separator is added by hand.
  const separator = lang === "en" ? "," : ".";
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator)}+`;
}

/** Degree, license, languages and work beyond teaching, from his LinkedIn profile. */
export default function CredentialsSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.credentials;

  return (
    <section
      id="credentials"
      className="section relative overflow-hidden py-24"
      aria-labelledby="credentials-title"
    >
      <div className="container-page">
        <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <SectionHeading id="credentials-title" eyebrow={copy.eyebrow} title={copy.title}>
            <p className="lead mt-6">{copy.intro}</p>
          </SectionHeading>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] ring-1 ring-[var(--border)]">
              <EditorialImage
                id="credentials"
                className="aspect-[16/9] w-full object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {credentials.map((credential, index) => {
            const Icon = credential.kind === "degree" ? GraduationCap : Award;
            return (
              <Reveal key={credential.id} delay={index * 0.1} className="h-full">
                <article className="card card-ribbon card-hover flex h-full gap-5 p-7">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--flag-navy)] text-white shadow-md">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-[var(--highlight)] uppercase">
                      {credential.kind === "degree" ? copy.degree : copy.license}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-[var(--text)]">
                      {credential.title[lang]}
                    </h3>
                    <p className="mt-1 text-[var(--text-muted)]">{credential.issuer[lang]}</p>
                    <p className="mt-3 font-display text-lg font-semibold text-[var(--text)]">
                      {credential.period}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Reveal className="h-full">
            <div className="card h-full p-7">
              <h3 className="flex items-start gap-2.5 font-display text-lg font-semibold text-[var(--text)]">
                <Languages
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--highlight)]"
                />
                {copy.languagesTitle}
              </h3>
              <ul className="mt-5 space-y-4">
                {languageSkills.map((language) => (
                  <li
                    key={language.id}
                    className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-3 last:border-0"
                  >
                    <span className="font-semibold text-[var(--text)]">{language.name[lang]}</span>
                    <span className="text-sm text-[var(--text-muted)]">{language.level[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="card h-full p-7">
              <h3 className="flex items-start gap-2.5 font-display text-lg font-semibold text-[var(--text)]">
                <Mic
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--highlight)]"
                />
                {copy.beyondTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {beyondTheClassroom.map((item) => (
                  <li key={item.en} className="flex gap-2.5 text-[var(--text)]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flag-red)]"
                    />
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="h-full">
            <div className="card h-full p-7">
              <h3 className="flex items-start gap-2.5 font-display text-lg font-semibold text-[var(--text)]">
                <School
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--highlight)]"
                />
                {copy.ncSchoolsTitle}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {northCarolinaSchools.map((school) => (
                  <li key={school} className="text-[var(--text)]">
                    {school}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Randolph County Schools · 2002 – 2003
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-5 rounded-[1.75rem] bg-[#0a66c2] p-7 text-white shadow-[0_30px_60px_-30px_rgba(10,102,194,0.8)] transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between"
            aria-label={`${t.about.linkedinAriaLabel} ${t.common.externalLinkSr}`}
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0a66c2]">
                <LinkedinIcon size={24} aria-hidden="true" />
              </span>
              <dl className="flex flex-wrap gap-x-8 gap-y-2">
                <div>
                  <dt className="sr-only">{copy.followersLabel}</dt>
                  <dd className="font-display text-3xl font-bold">
                    {formatCount(linkedinAudience.followers, lang)}
                  </dd>
                  <dd className="text-sm text-white/85">{copy.followersLabel}</dd>
                </div>
                <div>
                  <dt className="sr-only">{copy.connectionsLabel}</dt>
                  <dd className="font-display text-3xl font-bold">
                    {formatCount(linkedinAudience.connections, lang)}
                  </dd>
                  <dd className="text-sm text-white/85">{copy.connectionsLabel}</dd>
                </div>
              </dl>
            </div>
            <div className="sm:text-right">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-[#0a3161]">
                {t.about.linkedinCta}
              </span>
              <p className="mt-2 text-xs text-white/80">
                {copy.reviewedOn} {formatReviewDate(linkedinLastReviewed, lang)}
              </p>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
