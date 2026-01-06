import { useMemo, useState } from 'react';
import type { ChartItem } from '../../../types/dashboard';
import { Card } from '../../../components/ui/card';

type ProductionChartCardProps = {
  data6: ChartItem[];
  data12: ChartItem[];
};

export function ProductionChartCard({ data6, data12 }: ProductionChartCardProps) {
  const [period, setPeriod] = useState<'6m' | '12m'>('6m');
  const chartData = period === '6m' ? data6 : data12;
  const maxBar = useMemo(() => Math.max(...chartData.map((item) => item.value), 1), [chartData]);

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold">
            Produção por mês (últimos {period === '6m' ? '6' : '12'} meses)
          </h3>
          <p className="text-sm text-muted-foreground">Peso total produzido por mês</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border/30 bg-secondary/60 p-1">
          <button
            type="button"
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              period === '6m'
                ? 'bg-accent/20 text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setPeriod('6m')}
          >
            6 meses
          </button>
          <button
            type="button"
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              period === '12m'
                ? 'bg-accent/20 text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setPeriod('12m')}
          >
            12 meses
          </button>
        </div>
      </div>

      <div
        className="mt-6 grid h-[220px] grid-cols-[repeat(auto-fit,minmax(36px,1fr))] items-end gap-3"
        role="img"
        aria-label="Produção por mês"
      >
        {chartData.map((item) => (
          <div className="grid justify-items-center gap-2" key={item.label}>
            <div className="flex h-[180px] w-full items-end rounded-2xl border border-border/20 bg-secondary/70 p-1">
              <div
                className="w-full rounded-xl bg-primary dark:bg-gradient-to-t dark:from-accent/50 dark:to-accent"
                style={{ height: `${(item.value / maxBar) * 100}%` }}
                title={`${item.value} toneladas`}
              />
            </div>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

