import { Mail, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export default function ContactSection() {
  const { t } = useApp();
  const whatsappHref = `${profile.contact.whatsappUrl}?text=${encodeURIComponent(t.contact.whatsappMessage)}`;

  return (
    <section
      id="contact"
      className="section container-page pt-8 pb-24"
      aria-labelledby="contact-title"
    >
      <div className="ink-surface relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] sm:px-12">
        <div
          aria-hidden="true"
          className="star-field pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,var(--flag-navy)_0_34%,var(--flag-white)_34%_36%,var(--flag-red)_36%_100%)]"
        />
        <div className="relative">
          <SectionHeading
            id="contact-title"
            eyebrow={t.eyebrows.contact}
            title={t.contact.title}
            align="center"
            onInk
          />
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--text-on-ink-muted)]">
            {t.contact.text}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.contact.whatsappOption} ${t.common.externalLinkSr}`}
              className="btn btn-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t.contact.whatsappOption}
            </a>
            <a href={profile.contact.emailUrl} className="btn btn-on-ink">
              <Mail size={18} aria-hidden="true" />
              {t.contact.emailOption}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
