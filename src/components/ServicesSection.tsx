import { useApp } from "../context/AppContext";
import { services, servicesAvailabilityNote } from "../data/services";
import { SectionHeading } from "./SectionHeading";

export default function ServicesSection() {
  const { t, lang } = useApp();

  return (
    <section
      id="services"
      className="section container-page py-24"
      aria-labelledby="services-title"
    >
      <SectionHeading id="services-title" eyebrow={t.eyebrows.services} title={t.services.title}>
        <p className="lead mt-5">{servicesAvailabilityNote[lang]}</p>
      </SectionHeading>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div key={service.id} className="card card-hover group p-6">
            <span
              aria-hidden="true"
              className="font-display text-3xl font-semibold text-[color-mix(in_srgb,var(--flag-red)_75%,transparent)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-bold text-[var(--text)]">{service.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {service.description[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
