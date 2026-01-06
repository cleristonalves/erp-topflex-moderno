import type { Kpi } from '../../../types/dashboard';
import { Badge } from '../../../components/ui/badge';
import { Card } from '../../../components/ui/card';

const toneClassMap: Record<NonNullable<Kpi['tone']>, string> = {
  warning: 'text-amber-400',
  danger: 'text-destructive',
  positive: 'text-emerald-400',
};

type KpiCardProps = {
  kpi: Kpi;
};

export function KpiCard({ kpi }: KpiCardProps) {
  const toneClass = kpi.tone ? toneClassMap[kpi.tone] : 'text-foreground';

  return (
    <Card className="flex flex-col gap-3">
      <div className="text-sm text-muted-foreground">{kpi.title}</div>
      <div className="font-display text-3xl font-semibold">{kpi.value}</div>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {kpi.change ? <span className={`font-semibold ${toneClass}`}>{kpi.change}</span> : null}
        {kpi.badge ? (
          <Badge variant="warning" className="px-2 py-1 text-[0.7rem]">
            {kpi.badge}
          </Badge>
        ) : null}
      </div>
    </Card>
  );
}

