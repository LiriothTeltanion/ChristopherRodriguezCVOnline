import { Wifi } from "lucide-react";
import { useApp } from "../context/AppContext";
import { ColombiaFlagIcon, UsaFlagIcon, VenezuelaFlagIcon } from "./icons/FlagIcons";
import { SectionHeading } from "./SectionHeading";

export default function InternationalExperience() {
  const { t } = useApp();
  const { countries } = t.internationalExperience;
  const countryList = [
    { ...countries.venezuela, Flag: VenezuelaFlagIcon },
    { ...countries.colombia, Flag: ColombiaFlagIcon },
    { ...countries.unitedStates, Flag: UsaFlagIcon },
  ];

  return (
    <section
      id="international-experience"
      className="section band-muted py-24"
      aria-labelledby="international-experience-title"
    >
      <div className="container-page">
        <SectionHeading
          id="international-experience-title"
          eyebrow={t.eyebrows.international}
          title={t.internationalExperience.title}
        />
        <div className="mt-6 max-w-3xl space-y-2">
          {t.internationalExperience.description.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-[var(--text-muted)]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {countryList.map((country) => (
            <div key={country.name} className="card card-hover overflow-hidden p-0">
              <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-5">
                <country.Flag
                  size={44}
                  className="rounded-[4px] shadow-[0_6px_14px_-8px_rgb(0_0_0/0.6)]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-[var(--text)]">
                  {country.name}
                </h3>
              </div>
              <div className="px-6 pt-1 pb-6">
                <ul className="mt-4 space-y-2">
                  {country.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flag-red)]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-[var(--text-muted)]">
          <Wifi size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--accent)]" />
          <span>{t.internationalExperience.remoteNote}</span>
        </p>
      </div>
    </section>
  );
}
