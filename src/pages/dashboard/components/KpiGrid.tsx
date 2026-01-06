import type { Kpi } from '../../../types/dashboard';
import { KpiCard } from './KpiCard';

type KpiGridProps = {
  kpis: Kpi[];
};

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.title} kpi={kpi} />
      ))}
    </section>
  );
}
