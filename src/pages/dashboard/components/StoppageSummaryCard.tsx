import { useMemo } from 'react';
import type { StoppageItem } from '../../../types/dashboard';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Table, TableCell, TableHead, TableRow } from '../../../components/ui/table';

type StoppageSummaryCardProps = {
  stoppages: StoppageItem[];
};

export function StoppageSummaryCard({ stoppages }: StoppageSummaryCardProps) {
  const maxStop = useMemo(
    () => Math.max(...stoppages.map((item) => item.minutes), 1),
    [stoppages]
  );

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Paradas de máquina (hoje)</h3>
          <p className="text-sm text-muted-foreground">Resumo de interrupções</p>
        </div>
        <Button
          variant="outline"
          className="rounded-full border-accent/40 px-4 py-2 text-xs font-semibold text-accent hover:bg-accent/10"
        >
          Ver detalhes
        </Button>
      </div>

      <Table className="mt-4">
        <TableHead className="hidden grid-cols-[1.2fr_1fr_1fr] gap-4 border-b border-white/5 pb-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground md:grid">
          <span>Máquina</span>
          <span>Tipo de parada</span>
          <span>Duração</span>
        </TableHead>
        {stoppages.map((stop) => (
          <TableRow
            className="grid gap-3 border-b border-white/5 py-3 md:grid-cols-[1.2fr_1fr_1fr] md:items-center"
            key={stop.machine}
          >
            <TableCell className="text-sm font-semibold">{stop.machine}</TableCell>
            <TableCell className="text-sm text-muted-foreground">{stop.type}</TableCell>
            <TableCell className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold">{stop.duration}</span>
              <span
                className="h-1.5 rounded-full bg-primary dark:bg-accent/60"
                style={{ width: `${(stop.minutes / maxStop) * 100}%` }}
              />
            </TableCell>
          </TableRow>
        ))}
      </Table>
    </Card>
  );
}

