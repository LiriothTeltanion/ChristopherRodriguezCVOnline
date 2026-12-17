import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { LanguageCode, ProfessionalRole } from "../data/types";
import { ActiveStatusBadge } from "./ActiveStatusBadge";
import { ColombiaFlagIcon, UsaFlagIcon, VenezuelaFlagIcon } from "./icons/FlagIcons";

const FLAG_ICONS = {
  us: UsaFlagIcon,
  ve: VenezuelaFlagIcon,
  co: ColombiaFlagIcon,
};

type ExperienceDetailsProps = {
  role: ProfessionalRole;
  lang: LanguageCode;
  yearLabel: string;
  learnMoreLabel: string;
  showLessLabel: string;
  activeLabel: string;
  founderLabel: string;
};

/**
 * Single career-journey entry (current or previous). A star node sits on the
 * shared timeline spine, the year range reads first, and the detail panel
 * expands in place — reused for both groups in ExperienceTimeline so current
 * vs. previous share one accessible interaction pattern.
 */
export function ExperienceDetails({
  role,
  lang,
  yearLabel,
  learnMoreLabel,
  showLessLabel,
  activeLabel,
  founderLabel,
}: ExperienceDetailsProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const FlagIcon = role.locationFlag ? FLAG_ICONS[role.locationFlag] : null;

  return (
    <li className="relative pl-12">
      <span
        aria-hidden="true"
        className={`absolute top-5 left-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-[var(--bg)] ${
          role.current ? "bg-[var(--flag-red)]" : "bg-[var(--flag-navy)]"
        }`}
      >
        <svg viewBox="-6 -6 12 12" className="h-3 w-3" fill="#ffffff">
          <path d="M0 -5l1.18 3.62h3.8l-3.07 2.24 1.17 3.62L0 2.24l-3.08 2.24 1.18-3.62-3.08-2.24h3.8z" />
        </svg>
      </span>

      <div className="card card-hover grid gap-x-8 gap-y-3 p-5 sm:p-6 md:grid-cols-[9.5rem_1fr]">
        <p
          className={`font-display text-2xl leading-tight font-semibold md:text-[1.6rem] ${
            role.current ? "text-[var(--highlight)]" : "text-[var(--text)]"
          }`}
        >
          {yearLabel}
        </p>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-lg font-bold text-[var(--text)]">{role.role[lang]}</h4>
            {role.current ? (
              <ActiveStatusBadge label={role.founder ? founderLabel : activeLabel} />
            ) : null}
          </div>
          <p className="mt-0.5 text-sm font-semibold text-[var(--text-muted)]">
            {role.organization}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            {FlagIcon ? <FlagIcon size={14} className="rounded-[2px]" aria-hidden="true" /> : null}
            {role.location[lang]} · {role.dates[lang]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
            {role.shortDescription[lang]}
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={panelId}
            className="mt-3 inline-flex min-h-6 items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            {expanded ? showLessLabel : learnMoreLabel}
            <ChevronDown
              aria-hidden="true"
              size={14}
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {role.fullDescription[lang]}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </li>
  );
}
