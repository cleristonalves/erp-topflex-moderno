import { AlertOctagon, AlertTriangle, Check } from 'lucide-react';
import type { AlertItem } from '../../../types/dashboard';
import { Badge } from '../../../components/ui/badge';
import { Card } from '../../../components/ui/card';

type AlertsPanelProps = {
  alerts: AlertItem[];
};

const toneMap = {
  danger: {
    container: 'bg-destructive/15 text-destructive',
    label: 'text-destructive',
    icon: AlertOctagon,
  },
  warning: {
    container: 'bg-amber-400/15 text-amber-400',
    label: 'text-amber-400',
    icon: AlertTriangle,
  },
  ok: {
    container: 'bg-emerald-400/15 text-emerald-400',
    label: 'text-emerald-400',
    icon: Check,
  },
} as const;

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Alertas e Pendências</h3>
          <p className="text-sm text-muted-foreground">Acompanhe os pontos críticos</p>
        </div>
        <Badge variant="danger" className="px-3 py-1 text-[0.7rem]">
          Hoje
        </Badge>
      </div>

      {alerts.length === 0 ? (
        <div className="mt-4 rounded-[18px] border border-dashed border-border/40 bg-secondary/50 p-6 text-center">
          <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-sm font-semibold text-accent">
            OK
          </div>
          <h4 className="text-base font-semibold">Sem alertas críticos</h4>
          <p className="text-sm text-muted-foreground">Tudo sob controle neste momento.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          {alerts.map((alert) => {
            const tone = toneMap[alert.tone];
            const Icon = tone.icon;

            return (
              <div
                className="flex gap-3 rounded-2xl border border-border/20 bg-secondary/60 p-3"
                key={alert.text}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone.container}`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{alert.text}</p>
                  <span className={`mt-1 inline-flex text-xs font-semibold ${tone.label}`}>
                    {alert.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

