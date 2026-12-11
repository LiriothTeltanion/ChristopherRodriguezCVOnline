import { GraduationCap, Globe } from "lucide-react";
import { useApp } from "../context/AppContext";
import { currentRoles } from "../data/currentRoles";
import { metrics } from "../data/metrics";
import { profile } from "../data/profile";
import survivalEnglishLogo from "../assets/survival-english-logo.jpg";

const STRIPES = Array.from({ length: 13 }, (_, index) => index);
const STAR_ROWS = [0, 1, 2, 3, 4];
const STAR_COLS = [0, 1, 2, 3, 4, 5];

const STAR_PATH =
  "M0 -5l1.18 3.62h3.8l-3.07 2.24 1.17 3.62L0 2.24l-3.08 2.24 1.18-3.62-3.08-2.24h3.8z";

/**
 * Decorative hero composition: a softly tilted, stylized US flag behind an
 * illustrated "credential card" built from the real profile data (name,
 * title, current roles, years of experience). It is drawn in SVG/CSS — no
 * generated or altered photos of Christopher are used anywhere.
 *
 * The whole figure is exposed as one image with a descriptive label; its
 * text repeats information that is fully available in the page content.
 */
export function HeroVisual() {
  const { t, lang } = useApp();
  const roles = [...currentRoles].sort((a, b) => a.displayOrder - b.displayOrder);
  const years = metrics.find((metric) => metric.id === "years-experience");
  const focusById: Record<string, string> = {
    immersion: t.ecosystem.nodes.immersion.focus,
    unet: t.ecosystem.nodes.unet.focus,
    "survival-english": t.ecosystem.nodes.survivalEnglish.focus,
  };

  return (
    <figure
      role="img"
      aria-label={t.hero.visualLabel}
      className="relative mx-auto w-full max-w-[34rem] pt-2 select-none"
    >
      {/* Tilted flag panel */}
      <div className="absolute top-4 left-0 h-[15rem] w-[82%] -rotate-[4deg] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] sm:h-[18rem]">
        <svg viewBox="0 0 380 260" preserveAspectRatio="none" className="h-full w-full">
          {STRIPES.map((index) => (
            <rect
              key={index}
              y={index * 20}
              width="380"
              height="20"
              fill={index % 2 === 0 ? "var(--flag-red)" : "var(--flag-white)"}
            />
          ))}
          <rect width="170" height="140" fill="var(--flag-navy)" />
          {STAR_ROWS.map((row) =>
            STAR_COLS.map((col) => (
              <path
                key={`${row}-${col}`}
                d={STAR_PATH}
                transform={`translate(${18 + col * 27 + (row % 2) * 13} ${18 + row * 26})`}
                fill="#ffffff"
                opacity={row % 2 === 1 && col === 5 ? 0 : 0.95}
              />
            )),
          )}
          {/* soft light sweep */}
          <defs>
            <linearGradient id="hero-flag-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <rect width="380" height="260" fill="url(#hero-flag-sheen)" />
        </svg>
      </div>

      {/* Speech bubbles */}
      <div className="float-soft absolute top-10 right-[2%] z-20 rounded-2xl rounded-bl-sm bg-[var(--bg-elevated)] px-4 py-2 font-display text-xl font-semibold text-[var(--flag-navy)] shadow-lg ring-1 ring-[var(--border)] dark:text-[var(--accent)]">
        Hello!
      </div>
      <div
        className="float-soft absolute top-[8.5rem] -left-2 z-20 rounded-2xl rounded-br-sm sm:top-[10rem] bg-[var(--flag-red)] px-4 py-2 font-display text-xl font-semibold text-white shadow-lg"
        style={{ animationDelay: "1.5s" }}
      >
        ¡Hola!
      </div>

      {/* Credential card */}
      <div className="card card-ribbon relative z-10 mt-[7.5rem] ml-auto w-[90%] p-5 sm:mt-[9.5rem] sm:w-[80%] sm:p-6">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--flag-navy)] font-display text-xl font-bold text-white ring-4 ring-[color-mix(in_srgb,var(--flag-navy)_18%,transparent)]">
            CR
            <svg
              viewBox="-6 -6 12 12"
              className="absolute -right-1 -bottom-1 h-5 w-5 rounded-full bg-[var(--flag-red)] p-[3px]"
              fill="#ffffff"
            >
              <path d={STAR_PATH} />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg leading-tight font-semibold text-[var(--text)] sm:text-xl">
              {profile.displayName}
            </p>
            <p className="text-[0.8rem] font-semibold text-[var(--highlight)]">
              {t.hero.cardTitle}
            </p>
            <p className="text-xs text-[var(--text-muted)]">{t.hero.cardSubtitle}</p>
          </div>
        </div>

        <p className="mt-4 text-[0.68rem] font-bold tracking-[0.16em] text-[var(--text-muted)] uppercase">
          {t.hero.currentlyAt}
        </p>
        <ul className="mt-2 space-y-2">
          {roles.map((role) => (
            <li
              key={role.id}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-muted)] px-3 py-2"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--bg-elevated)] text-[0.62rem] font-bold text-[var(--flag-navy)] ring-1 ring-[var(--border)] dark:text-[var(--accent)]">
                {role.id === "survival-english" ? (
                  <img src={survivalEnglishLogo} alt="" className="h-full w-full object-cover" />
                ) : role.id === "unet" ? (
                  <GraduationCap size={16} aria-hidden="true" />
                ) : (
                  <Globe size={16} aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-[var(--text)]">
                  {role.id === "unet" ? "UNET" : role.organization}
                </span>
                <span className="block text-xs leading-snug text-[var(--text-muted)]">
                  {focusById[role.id] ?? role.role[lang]}
                </span>
              </span>
              <span className="status-dot" />
            </li>
          ))}
        </ul>

        {years ? (
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-[var(--border)] pt-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl leading-none font-bold text-[var(--highlight)]">
                {years.value}
              </span>
              <span className="max-w-[9rem] text-xs leading-tight font-medium text-[var(--text-muted)]">
                {years.label[lang]}
              </span>
            </div>
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2].map((star) => (
                <svg key={star} viewBox="-6 -6 12 12" className="h-4 w-4" fill="var(--star)">
                  <path d={STAR_PATH} />
                </svg>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </figure>
  );
}
