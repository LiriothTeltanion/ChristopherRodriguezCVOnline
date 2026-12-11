import { useApp } from "../context/AppContext";
import { SectionHeading } from "./SectionHeading";

export default function TeachingPhilosophy() {
  const { t } = useApp();
  const [lead, ...rest] = t.philosophy.text;

  return (
    <section
      id="philosophy"
      className="section band-muted py-24"
      aria-labelledby="philosophy-title"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <SectionHeading
            id="philosophy-title"
            eyebrow={t.eyebrows.philosophy}
            title={t.philosophy.title}
          />
          <div className="mt-8 space-y-4">
            {rest.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-[var(--text-muted)]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card card-ribbon relative p-8 pr-16">
            <svg
              viewBox="-6 -6 12 12"
              className="absolute top-6 right-6 h-8 w-8 opacity-25"
              fill="var(--flag-red)"
              aria-hidden="true"
            >
              <path d="M0 -5l1.18 3.62h3.8l-3.07 2.24 1.17 3.62L0 2.24l-3.08 2.24 1.18-3.62-3.08-2.24h3.8z" />
            </svg>
            <p className="relative font-display text-2xl leading-snug font-medium text-[var(--text)]">
              {lead}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              {t.philosophy.valuesTitle}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.philosophy.values.map((value) => (
                <li
                  key={value}
                  className="tag bg-[var(--bg-elevated)] font-semibold text-[var(--text)]"
                >
                  <svg
                    viewBox="-6 -6 12 12"
                    className="h-3 w-3"
                    fill="var(--flag-red)"
                    aria-hidden="true"
                  >
                    <path d="M0 -5l1.18 3.62h3.8l-3.07 2.24 1.17 3.62L0 2.24l-3.08 2.24 1.18-3.62-3.08-2.24h3.8z" />
                  </svg>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
