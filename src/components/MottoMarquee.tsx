import { programs } from "../data/programs";

const STAR = "★";

/**
 * A slow ribbon with the slogans of Christopher's programs. The list is
 * rendered twice so the CSS loop is seamless; the copy is hidden from screen
 * readers, which read the slogans once on each program card instead. Under
 * reduced motion the ribbon stays still.
 */
export default function MottoMarquee() {
  const mottos = programs.flatMap((program) => (program.motto ? [program.motto] : []));
  const items = [...mottos, ...mottos];

  return (
    <div className="motto-marquee ink-surface relative overflow-hidden py-6" aria-hidden="true">
      <div className="motto-track flex w-max gap-12">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-12">
            {items.map((motto, index) => (
              <span
                key={`${copy}-${index}`}
                className="flex items-center gap-12 font-display text-2xl font-semibold whitespace-nowrap text-white italic sm:text-3xl"
              >
                {motto}
                <span className="text-lg text-[var(--highlight-on-ink)] not-italic">{STAR}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
