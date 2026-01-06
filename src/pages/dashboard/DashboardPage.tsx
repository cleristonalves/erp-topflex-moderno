import { dashboardService } from '../../services/dashboard.service';
import { KpiGrid } from './components/KpiGrid';
import { ProductionChartCard } from './components/ProductionChartCard';
import { TopProductsTable } from './components/TopProductsTable';
import { AlertsPanel } from './components/AlertsPanel';
import { RecentActivityFeed } from './components/RecentActivityFeed';
import { StoppageSummaryCard } from './components/StoppageSummaryCard';

export function DashboardPage() {
  const kpis = dashboardService.getKpis();
  const { data6, data12 } = dashboardService.getChartData();
  const topProducts = dashboardService.getTopProducts();
  const alerts = dashboardService.getAlerts();
  const activities = dashboardService.getActivities();
  const stoppages = dashboardService.getStoppages();

  return (
    <div>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-wide">Dashboard</h1>
          <p className="mt-2 text-sm text-muted-foreground">Visão geral da fábrica hoje</p>
        </div>
      </div>

      <KpiGrid kpis={kpis} />

      <section className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <div className="grid gap-5">
          <ProductionChartCard data6={data6} data12={data12} />
          <TopProductsTable products={topProducts} />
        </div>
        <div className="grid gap-5">
          <AlertsPanel alerts={alerts} />
          <RecentActivityFeed activities={activities} />
        </div>
      </section>

      <section className="mt-6">
        <StoppageSummaryCard stoppages={stoppages} />
      </section>
    </div>
  );
}
