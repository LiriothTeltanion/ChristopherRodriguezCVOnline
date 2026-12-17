import type { CSSProperties } from "react";
import { useApp } from "../context/AppContext";
import { cefrLevels, methodSteps } from "../data/linkedinProfile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * The six-step method Christopher publishes for his bootcamps, plus the
 * A1–C2 level ladder. Shown on the navy ink surface for contrast with the
 * light sections around it.
 */
export default function MethodSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.method;

  return (
    <section
      id="method"
      className="section ink-surface relative overflow-hidden py-24"
      aria-labelledby="method-title"
    >
      <div
        aria-hidden="true"
        className="star-field pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="container-page relative">
        <SectionHeading
          id="method-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          align="center"
          onInk
        >
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--text-on-ink-muted)]">
            {copy.intro}
          </p>
        </SectionHeading>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {methodSteps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={(index % 3) * 0.1} className="h-full">
                <div className="method-step h-full rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.08]">
                  <span className="font-display text-4xl leading-none font-bold text-[var(--highlight-on-ink)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-on-ink)]">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-on-ink-muted)]">
                    {step.text[lang]}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16">
          <h3 className="text-center text-sm font-bold tracking-[0.16em] text-[var(--text-on-ink-muted)] uppercase">
            {copy.levelsTitle}
          </h3>
          <ol className="cefr-ladder mx-auto mt-6 grid max-w-4xl grid-cols-3 items-end gap-3 sm:grid-cols-6">
            {cefrLevels.map((level, index) => (
              <li
                key={level.code}
                className="flex min-h-20 flex-col items-center justify-end rounded-2xl sm:min-h-(--cefr-step) bg-white/[0.06] px-2 pt-3 pb-4 text-center ring-1 ring-white/12"
                style={{ "--cefr-step": `${5 + index * 0.9}rem` } as CSSProperties}
              >
                <span className="font-display text-2xl font-bold text-white">{level.code}</span>
                <span className="mt-1 text-xs leading-tight text-[var(--text-on-ink-muted)]">
                  {level.name[lang]}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-center text-xs text-[var(--text-on-ink-muted)]">
            {copy.levelsNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
