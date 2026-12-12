import ProgramFinder from "./ProgramFinder";
import { ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import { LinkedinIcon } from "./icons/BrandIcons";
import { useApp } from "../context/AppContext";
import { metrics } from "../data/metrics";
import { profile } from "../data/profile";
import { programs } from "../data/programs";
import { servicesAvailabilityNote } from "../data/services";
import { EditorialImage } from "./EditorialImage";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * The invitation to study: Christopher's two current programs (from his own
 * LinkedIn announcements), three plain steps to begin, and direct contact
 * plus LinkedIn so visitors can follow him and keep up with new courses.
 */
export default function StartLearningSection() {
  const { t, lang } = useApp();
  const copy = t.premium.startLearning;
  const programsCopy = t.premium.programs;
  const years = metrics.find((metric) => metric.id === "years-experience");
  const whatsappHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;

  return (
    <section
      id="start-learning"
      className="section relative overflow-hidden py-24"
      aria-labelledby="start-learning-title"
    >
      <div className="container-page">
        <ProgramFinder />
        {/* Programs */}
        <SectionHeading
          id="programs-title"
          eyebrow={programsCopy.eyebrow}
          title={programsCopy.title}
          align="center"
        >
          <p className="lead mx-auto mt-6">{programsCopy.intro}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {programs.map((program, index) => {
            const programHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(
              programsCopy.whatsappMessage.replace("{program}", program.name),
            )}`;
            return (
              <Reveal key={program.id} delay={index * 0.12} className="h-full">
                <article className="program-card card card-ribbon card-hover flex h-full flex-col p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[var(--text)] sm:text-[1.7rem]">
                      {program.name}
                    </h3>
                    {program.levels ? (
                      <span className="tag shrink-0 font-semibold">
                        <span className="sr-only">{programsCopy.levelsLabel}: </span>
                        {program.levels}
                      </span>
                    ) : null}
                  </div>
                  {program.motto ? (
                    <p className="mt-2 font-display text-base font-semibold text-[var(--highlight)] italic">
                      {program.motto}
                    </p>
                  ) : null}
                  <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                    {program.tagline[lang]}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.14em] text-[var(--highlight)] uppercase">
                        {programsCopy.formatLabel}
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {program.format.map((item) => (
                          <li key={item.en} className="flex gap-2.5 text-sm text-[var(--text)]">
                            <Check
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--status-active)]"
                            />
                            {item[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.14em] text-[var(--highlight)] uppercase">
                        {programsCopy.areasLabel}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {program.areas.map((area) => (
                          <li key={area.en} className="tag text-xs">
                            {area[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto pt-7">
                    <a
                      href={programHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-navy"
                      aria-label={`${programsCopy.cta}: ${program.name} ${t.common.externalLinkSr}`}
                    >
                      {programsCopy.cta}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Start learning */}
        <div className="mt-24 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] ring-1 ring-[var(--border)]">
              <EditorialImage
                id="study-desk"
                className="aspect-[4/3] w-full object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
            {years ? (
              <div className="absolute -bottom-6 left-6 rounded-2xl bg-[var(--flag-navy)] px-5 py-4 text-white shadow-xl ring-4 ring-[var(--bg)] sm:left-auto sm:-right-4">
                <p className="font-display text-4xl leading-none font-bold">{years.value}</p>
                <p className="mt-1 text-sm text-[var(--text-on-ink-muted)]">{copy.badgeLabel}</p>
              </div>
            ) : null}
          </Reveal>

          <div>
            <SectionHeading id="start-learning-title" eyebrow={copy.eyebrow} title={copy.title}>
              <p className="lead mt-6">{copy.intro}</p>
            </SectionHeading>

            <h3 className="mt-9 text-sm font-bold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {copy.stepsTitle}
            </h3>
            <ol className="mt-4 space-y-4">
              {copy.steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.08}>
                  <li className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--flag-red)] font-display text-lg font-bold text-white"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-[var(--text)]">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                        {step.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label={`${copy.whatsappCta} ${t.common.externalLinkSr}`}
              >
                <MessageCircle size={17} aria-hidden="true" />
                {copy.whatsappCta}
              </a>
              <a href={profile.contact.emailUrl} className="btn btn-secondary">
                <Mail size={16} aria-hidden="true" />
                {copy.emailCta}
              </a>
            </div>
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              {servicesAvailabilityNote[lang]}
            </p>
          </div>
        </div>

        {/* LinkedIn */}
        <Reveal className="mt-20">
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] border border-[var(--border)] bg-[var(--bg-elevated)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0a66c2] text-white">
                <LinkedinIcon size={24} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  {copy.linkedinTitle}
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                  {copy.linkedinText}
                </p>
              </div>
            </div>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navy shrink-0"
              aria-label={`${t.about.linkedinAriaLabel} ${t.common.externalLinkSr}`}
            >
              {t.about.linkedinCta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
