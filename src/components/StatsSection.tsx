import { useApp } from "../context/AppContext";
import { getVisibleMetrics } from "../data/metrics";
import { VerificationAwareMetric } from "./VerificationAwareMetric";
import { SectionHeading } from "./SectionHeading";

export default function StatsSection() {
  const { t, lang } = useApp();
  const visibleMetrics = getVisibleMetrics();

  return (
    <section id="stats" className="section container-page py-24" aria-labelledby="stats-title">
      <SectionHeading id="stats-title" eyebrow={t.eyebrows.stats} title={t.stats.title} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleMetrics.map((metric) => (
          <VerificationAwareMetric key={metric.id} metric={metric} lang={lang} />
        ))}
      </div>
    </section>
  );
}
