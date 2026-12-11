import { useApp } from "../context/AppContext";
import { currentRoles } from "../data/currentRoles";
import { previousExperience } from "../data/experience";
import type { ProfessionalRole } from "../data/types";
import { ExperienceDetails } from "./ExperienceDetails";
import { SectionHeading } from "./SectionHeading";

/** "2017 – Present", "2018", "2002 – 2003": derived only from the role data. */
function yearRange(role: ProfessionalRole, presentLabel: string): string {
  const start = role.startDate?.slice(0, 4) ?? null;
  const end = role.endDate ? role.endDate.slice(0, 4) : role.current ? presentLabel : null;
  if (start && end && start !== end) return `${start} – ${end}`;
  return start ?? end ?? "";
}

export default function ExperienceTimeline() {
  const { t, lang } = useApp();
  const orderedCurrent = [...currentRoles].sort((a, b) => a.displayOrder - b.displayOrder);
  const orderedPrevious = [...previousExperience].sort((a, b) => a.displayOrder - b.displayOrder);
  const present = t.experienceExtras.present;

  const groups = [
    { key: "current", title: t.experience.currentGroupTitle, roles: orderedCurrent },
    { key: "previous", title: t.experience.previousGroupTitle, roles: orderedPrevious },
  ];

  return (
    <section id="experience" className="section py-24" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow={t.eyebrows.experience}
          title={t.experience.title}
        >
          <p className="lead mt-5">{t.experienceExtras.journeyIntro}</p>
        </SectionHeading>

        <div className="mt-14 space-y-12">
          {groups.map((group) => (
            <div key={group.key}>
              <h3
                className={`mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase ${
                  group.key === "current" ? "text-[var(--highlight)]" : "text-[var(--text-muted)]"
                }`}
              >
                {group.title}
                <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
              </h3>
              <ol className="relative space-y-5">
                <span aria-hidden="true" className="timeline-spine" />
                {group.roles.map((role) => (
                  <ExperienceDetails
                    key={role.id}
                    role={role}
                    lang={lang}
                    yearLabel={yearRange(role, present)}
                    learnMoreLabel={t.currentTeaching.learnMore}
                    showLessLabel={t.currentTeaching.showLess}
                    activeLabel={t.common.currentStatus}
                    founderLabel={t.common.founderStatus}
                  />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
