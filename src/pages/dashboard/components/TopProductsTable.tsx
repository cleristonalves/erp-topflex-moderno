import { MoreHorizontal } from 'lucide-react';
import type { ProductItem } from '../../../types/dashboard';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Table, TableCell, TableHead, TableRow } from '../../../components/ui/table';

type TopProductsTableProps = {
  products: ProductItem[];
};

export function TopProductsTable({ products }: TopProductsTableProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Top 5 produtos por faturamento</h3>
          <p className="text-sm text-muted-foreground">Últimos 30 dias</p>
        </div>
        <Button variant="text" className="px-0 py-0 text-sm font-semibold text-accent">
          Ver todos
        </Button>
      </div>

      <Table className="mt-4">
        <TableHead className="hidden grid-cols-[1.4fr_1fr_0.9fr] gap-4 border-b border-white/5 pb-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground md:grid">
          <span>Produto</span>
          <span>Cliente</span>
          <span>Faturamento</span>
        </TableHead>
        {products.map((row) => (
          <TableRow
            className="grid gap-3 border-b border-white/5 py-3 md:grid-cols-[1.4fr_1fr_0.9fr] md:items-center"
            key={row.product}
          >
            <TableCell className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">{row.product}</span>
              <Badge variant="accent">Ativo</Badge>
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">{row.client}</TableCell>
            <TableCell className="flex items-center justify-between gap-3 md:justify-end">
              <span className="text-sm font-semibold">{row.revenue}</span>
              <Button
                size="icon"
                variant="outline"
                className="h-8 w-8 rounded-lg border-border/20 bg-secondary/60 text-muted-foreground hover:border-accent/40 hover:text-foreground"
                aria-label="Ações do produto"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </Table>
    </Card>
  );
}

