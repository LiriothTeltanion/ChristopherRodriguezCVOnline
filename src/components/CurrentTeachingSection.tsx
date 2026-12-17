import { motion } from "framer-motion";
import { Compass, GraduationCap, Globe } from "lucide-react";
import { useApp } from "../context/AppContext";
import { currentRoles } from "../data/currentRoles";
import { CurrentRoleCard } from "./CurrentRoleCard";
import { EditorialImage } from "./EditorialImage";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const roleIcons: Record<string, typeof Globe> = {
  immersion: Globe,
  unet: GraduationCap,
  "survival-english": Compass,
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: "easeOut" as const },
  }),
};

export default function CurrentTeachingSection() {
  const { t, lang } = useApp();
  const orderedRoles = [...currentRoles].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="current-teaching"
      className="section band-muted relative py-24"
      aria-labelledby="current-teaching-title"
    >
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionHeading
              id="current-teaching-title"
              eyebrow={t.eyebrows.currentTeaching}
              title={t.currentTeaching.title}
            >
              <p className="lead mt-5">{t.currentTeaching.subtitle}</p>
            </SectionHeading>

            <div className="mt-5 max-w-3xl space-y-3">
              {t.currentTeaching.introduction.map((paragraph, index) => (
                <p key={index} className="leading-relaxed text-[var(--text)]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_hsl(var(--shadow-color)/0.9)] ring-1 ring-[var(--border)]">
              <EditorialImage
                id="online-class"
                className="aspect-[16/10] w-full object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </Reveal>
        </div>

        <div
          role="list"
          aria-label={t.currentTeaching.title}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {orderedRoles.map((role, index) => (
            <motion.div
              key={role.id}
              role="listitem"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={index * 0.12}
              variants={fadeUp}
            >
              <CurrentRoleCard role={role} lang={lang} Icon={roleIcons[role.id] ?? Globe} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
