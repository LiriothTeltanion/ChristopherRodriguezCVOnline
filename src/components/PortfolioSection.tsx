import { CalendarDays, MapPin } from "lucide-react";
import { useApp } from "../context/AppContext";
import { portfolioCases } from "../data/portfolio";
import { EditorialImage } from "./EditorialImage";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Selected work, shown as large alternating image-and-text chapters so the
 * landing also reads as a teaching portfolio.
 */
export default function PortfolioSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.portfolio;

  return (
    <section
      id="portfolio"
      className="section relative overflow-hidden py-24"
      aria-labelledby="portfolio-title"
    >
      <div className="container-page">
        <SectionHeading
          id="portfolio-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          align="center"
        >
          <p className="lead mx-auto mt-6 max-w-2xl">{copy.intro}</p>
        </SectionHeading>

        <ol className="mt-16 space-y-20 lg:space-y-28">
          {portfolioCases.map((item, index) => {
            const reversed = index % 2 === 1;
            return (
              <li key={item.id}>
                <article
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                  aria-labelledby={`case-${item.id}`}
                >
                  <Reveal className={reversed ? "lg:order-2" : undefined}>
                    <div className="portfolio-figure relative overflow-hidden rounded-[2rem] shadow-[0_50px_100px_-50px_hsl(var(--shadow-color)/0.95)] ring-1 ring-[var(--border)]">
                      <EditorialImage
                        id={item.image}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 45vw, 100vw"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-5 left-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--flag-navy)] font-display text-lg font-bold text-white shadow-lg ring-2 ring-white/70"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.1} className={reversed ? "lg:order-1" : undefined}>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays
                          size={15}
                          aria-hidden="true"
                          className="text-[var(--highlight)]"
                        />
                        {item.period[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} aria-hidden="true" className="text-[var(--highlight)]" />
                        {item.place[lang]}
                      </span>
                    </div>
                    <h3
                      id={`case-${item.id}`}
                      className="mt-4 font-display text-3xl leading-tight font-semibold text-[var(--text)] sm:text-4xl"
                    >
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm font-bold tracking-[0.12em] text-[var(--highlight)] uppercase">
                      {item.role[lang]}
                    </p>
                    <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
                      {item.summary[lang]}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {item.highlights.map((highlight) => (
                        <li key={highlight.en} className="flex gap-3 text-[var(--text)]">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[var(--flag-red)]"
                          />
                          {highlight[lang]}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ol>

        <p className="mt-16 text-center text-xs text-[var(--text-muted)]">{copy.sourceNote}</p>
      </div>
    </section>
  );
}
