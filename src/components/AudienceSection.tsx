import { Briefcase, Coffee, Plane, Sprout, Headset } from "lucide-react";
import { useApp } from "../context/AppContext";
import { audiences, type Audience } from "../data/linkedinProfile";
import { EditorialImage } from "./EditorialImage";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const audienceIcons: Record<Audience["id"], typeof Briefcase> = {
  professionals: Briefcase,
  service: Headset,
  baristas: Coffee,
  newcomers: Sprout,
  travelers: Plane,
};

/** Who Christopher's bootcamps are written for, as he describes it on LinkedIn. */
export default function AudienceSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.audience;

  return (
    <section
      id="audience"
      className="section band-muted relative overflow-hidden py-24"
      aria-labelledby="audience-title"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="audience-title" eyebrow={copy.eyebrow} title={copy.title}>
            <p className="lead mt-6">{copy.intro}</p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-9">
            <div className="overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] ring-1 ring-[var(--border)]">
              <EditorialImage
                id="cafe"
                className="aspect-[16/10] w-full object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {audiences.map((audience, index) => {
            const Icon = audienceIcons[audience.id];
            return (
              <li
                key={audience.id}
                className={index === audiences.length - 1 ? "sm:col-span-2" : undefined}
              >
                <Reveal delay={(index % 2) * 0.1} className="h-full">
                  <div className="card card-hover h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--flag-navy)] text-white shadow-md">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[var(--text)]">
                      {audience.title[lang]}
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--text-muted)]">
                      {audience.text[lang]}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
