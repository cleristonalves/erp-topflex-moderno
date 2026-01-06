import type { ActivityItem } from '../../../types/dashboard';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';

type RecentActivityFeedProps = {
  activities: ActivityItem[];
};

export function RecentActivityFeed({ activities }: RecentActivityFeedProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Atividade recente</h3>
          <p className="text-sm text-muted-foreground">Movimentações na fábrica</p>
        </div>
        <Button variant="text" className="px-0 py-0 text-sm font-semibold text-accent">
          Ver feed
        </Button>
      </div>

      {activities.length === 0 ? (
        <div className="mt-4 rounded-[18px] border border-dashed border-border/40 bg-secondary/50 p-6 text-center">
          <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-sm font-semibold text-accent">
            ...
          </div>
          <h4 className="text-base font-semibold">Nenhuma atividade recente</h4>
          <p className="text-sm text-muted-foreground">
            As atualizações aparecerão aqui conforme ocorrerem.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          {activities.map((activity) => (
            <div
              className="flex items-center justify-between gap-4 rounded-2xl border border-border/20 bg-secondary/60 p-3"
              key={activity.text}
            >
              <div>
                <p className="text-sm font-medium">{activity.text}</p>
                <span className="mt-1 block text-xs text-muted-foreground">{activity.time}</span>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-primary dark:bg-accent dark:shadow-[0_0_10px_rgba(32,214,199,0.5)]" />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

