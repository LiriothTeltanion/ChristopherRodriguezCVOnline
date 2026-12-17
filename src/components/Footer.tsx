import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { institutionLinks } from "../data/institutions";
import { InstagramIcon, LinkedinIcon, TiktokIcon, YoutubeIcon } from "./icons/BrandIcons";

const iconLinkClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-[var(--text-on-ink-muted)] transition-colors hover:border-white hover:text-white";

const socialIcons: Record<string, typeof YoutubeIcon> = {
  "survival-english-youtube": YoutubeIcon,
  "survival-english-tiktok": TiktokIcon,
  "survival-english-instagram": InstagramIcon,
};

export default function Footer() {
  const { t, lang } = useApp();
  const socialLinks = institutionLinks["survival-english"] ?? [];

  return (
    <footer className="ink-surface relative overflow-hidden">
      <div aria-hidden="true" className="flag-ribbon" />
      <div
        aria-hidden="true"
        className="star-field pointer-events-none absolute inset-0 opacity-30"
      />
      <div className="container-page relative grid gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="font-display text-2xl font-semibold text-[var(--text-on-ink)]">
            {profile.displayName}
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--highlight-on-ink)]">
            {profile.primaryTitle[lang]}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-on-ink-muted)]">
            {t.about.shortBio}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex items-center gap-2">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.about.linkedinAriaLabel} ${t.common.externalLinkSr}`}
              className={iconLinkClass}
            >
              <LinkedinIcon size={17} aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="h-5 w-px bg-white/20" />
            {socialLinks.map((link) => {
              const SocialIcon = socialIcons[link.id] ?? YoutubeIcon;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.ariaLabel[lang]} ${t.common.externalLinkSr}`}
                  className={iconLinkClass}
                >
                  <SocialIcon size={17} aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <a
            href="#hero"
            className="inline-flex min-h-6 items-center text-sm font-semibold text-[var(--text-on-ink)] underline-offset-4 hover:underline"
          >
            {t.footer.backToTop} ↑
          </a>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <p className="container-page py-5 text-xs text-[var(--text-on-ink-muted)]">
          © {new Date().getFullYear()} {profile.displayName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
