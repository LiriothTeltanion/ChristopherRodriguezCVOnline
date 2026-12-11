import { Compass, GraduationCap, Globe } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import survivalEnglishLogo from "../assets/survival-english-logo.jpg";
import { SectionHeading } from "./SectionHeading";

export default function ProfessionalEcosystem() {
  const { t } = useApp();
  const { nodes } = t.ecosystem;
  const [intro, ...points] = t.ecosystem.description;

  const items = [
    {
      id: "immersion",
      Icon: Globe,
      logo: null,
      name: nodes.immersion.name,
      focus: nodes.immersion.focus,
    },
    {
      id: "unet",
      Icon: GraduationCap,
      logo: null,
      name: nodes.unet.name,
      focus: nodes.unet.focus,
    },
    {
      id: "survival-english",
      Icon: Compass,
      logo: survivalEnglishLogo,
      name: nodes.survivalEnglish.name,
      focus: nodes.survivalEnglish.focus,
    },
  ];

  return (
    <section
      id="ecosystem"
      className="section ink-surface relative overflow-hidden py-24"
      aria-labelledby="ecosystem-title"
    >
      <div
        aria-hidden="true"
        className="star-field pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-[var(--flag-red)]"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <SectionHeading
              id="ecosystem-title"
              eyebrow={t.eyebrows.ecosystem}
              title={t.ecosystem.title}
              onInk
            />
            <p className="mt-6 leading-relaxed text-[var(--text-on-ink-muted)]">{intro}</p>
            <ul className="mt-4 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[var(--text-on-ink)]">
                  <svg
                    viewBox="-6 -6 12 12"
                    className="mt-1.5 h-3.5 w-3.5 shrink-0"
                    fill="var(--star)"
                    aria-hidden="true"
                  >
                    <path d="M0 -5l1.18 3.62h3.8l-3.07 2.24 1.17 3.62L0 2.24l-3.08 2.24 1.18-3.62-3.08-2.24h3.8z" />
                  </svg>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
            <div className="flex flex-col items-center gap-2">
              <div
                aria-hidden="true"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--flag-red)] font-display text-2xl font-bold text-white ring-8 ring-white/10"
              >
                CR
              </div>
              <p className="font-display text-lg font-semibold">{t.ecosystem.centerLabel}</p>
            </div>

            <div className="mt-6 flex w-full flex-col items-center gap-0 md:flex-row md:items-stretch md:justify-center">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="flex w-full flex-col items-center md:w-auto md:flex-1 md:flex-row"
                >
                  {index > 0 ? <div className="ecosystem-connector" aria-hidden="true" /> : null}
                  <div className="flex w-full max-w-[14rem] flex-col items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-5 text-center md:max-w-none">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt=""
                        aria-hidden="true"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                        <item.Icon aria-hidden="true" size={22} className="text-white" />
                      </span>
                    )}
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="text-xs leading-snug text-[var(--text-on-ink-muted)]">
                      {item.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only">{profile.fullName}</p>
    </section>
  );
}
