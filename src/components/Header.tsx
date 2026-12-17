import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import { ColorThemeSwitcher } from "./ColorThemeSwitcher";

/** "CR" monogram on a navy shield with a single star, used as the site mark. */
function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--flag-navy)] font-display text-[0.95rem] font-bold tracking-tight text-white shadow-[0_8px_18px_-10px_var(--flag-navy)]"
    >
      CR
      <svg
        viewBox="0 0 24 24"
        className="absolute -top-1.5 -right-1.5 h-4 w-4 drop-shadow"
        fill="var(--flag-red)"
        stroke="#ffffff"
        strokeWidth="1.5"
      >
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.5 6.6-.8z" />
      </svg>
    </span>
  );
}

const NAV_IDS = [
  "about",
  "current-teaching",
  "experience",
  "services",
  "philosophy",
  "contact",
] as const;

export default function Header() {
  const { t } = useApp();
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navLabel: Record<string, string> = {
    about: t.nav.about,
    "current-teaching": t.nav.currentTeaching,
    experience: t.nav.experience,
    services: t.nav.services,
    philosophy: t.nav.philosophy,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>
      <div aria-hidden="true" className="editorial-topline" />
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-3 xl:gap-4">
        <a href="#hero" className="group flex items-center gap-2.5 whitespace-nowrap">
          <Monogram />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.05rem] font-semibold tracking-tight text-[var(--text)]">
              {profile.displayName}
            </span>
            <span className="mt-1 hidden sm:block lg:hidden xl:block text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {t.hero.cardTitle}
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-3 lg:flex xl:gap-6">
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav-link"
              aria-current={activeId === id ? "true" : undefined}
            >
              {navLabel[id]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <ColorThemeSwitcher />
          <ThemeToggle />
          <LanguageSelector />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={t.common.toggleMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-[var(--border)] bg-[var(--bg)] lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-4">
            {NAV_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeId === id ? "true" : undefined}
                className="nav-link rounded-md px-2 py-2.5"
              >
                {navLabel[id]}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-3 px-2">
              <ColorThemeSwitcher />
              <ThemeToggle />
              <LanguageSelector />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
