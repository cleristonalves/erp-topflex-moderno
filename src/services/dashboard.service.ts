import type {
  ActivityItem,
  AlertItem,
  ChartItem,
  Kpi,
  NavItem,
  ProductItem,
  StoppageItem,
} from '../types/dashboard';

const navItems: NavItem[] = [
  {
    label: 'Início',
    active: true,
    items: ['Visão geral', 'Indicadores', 'Mapa da fábrica'],
  },
  {
    label: 'Operações',
    items: ['Ordens de Produção', 'Roteiros', 'Qualidade'],
  },
  {
    label: 'Comercial',
    items: ['Pedidos', 'Clientes', 'Preço por produto'],
  },
  {
    label: 'Financeiro',
    items: ['Fluxo de caixa', 'Contas a pagar', 'Contas a receber'],
  },
  {
    label: 'Fiscal',
    items: ['NF-e', 'Apurações', 'Arquivos SPED'],
  },
  {
    label: 'Gestão',
    items: ['Indicadores', 'Usuários', 'Configurações'],
  },
];

const createActions = ['Nova OP', 'Novo Pedido', 'Nova Compra', 'Novo Pix', 'Nova NF-e'];

const kpis: Kpi[] = [
  {
    title: 'Produção do dia (kg)',
    value: '8.450 kg',
    change: '+6% vs ontem',
    tone: 'positive',
  },
  {
    title: 'OPs em andamento',
    value: '12',
    badge: '3 atrasadas',
    tone: 'warning',
  },
  {
    title: 'Refugo do dia',
    value: '1,8%',
    change: '-0,4pp',
    tone: 'positive',
  },
  {
    title: 'Caixa hoje',
    value: 'R$ 20.850',
    change: '+R$ 2.100',
    tone: 'positive',
  },
];

const chartData6: ChartItem[] = [
  { label: 'Abr', value: 68 },
  { label: 'Mai', value: 78 },
  { label: 'Jun', value: 72 },
  { label: 'Jul', value: 84 },
  { label: 'Ago', value: 76 },
  { label: 'Set', value: 92 },
];

const chartData12: ChartItem[] = [
  { label: 'Out', value: 52 },
  { label: 'Nov', value: 58 },
  { label: 'Dez', value: 64 },
  { label: 'Jan', value: 70 },
  { label: 'Fev', value: 66 },
  { label: 'Mar', value: 74 },
  { label: 'Abr', value: 68 },
  { label: 'Mai', value: 78 },
  { label: 'Jun', value: 72 },
  { label: 'Jul', value: 84 },
  { label: 'Ago', value: 76 },
  { label: 'Set', value: 92 },
];

const topProducts: ProductItem[] = [
  { product: 'Saco PP', client: 'MMC Alimentos', revenue: 'R$ 320.000' },
  { product: 'Filme PEBD', client: 'NovaPlast', revenue: 'R$ 285.400' },
  { product: 'Bobina Impressa', client: 'Vitta', revenue: 'R$ 244.900' },
  { product: 'Laminado', client: 'Primax', revenue: 'R$ 198.650' },
  { product: 'Saco com Aba', client: 'Zetta', revenue: 'R$ 165.200' },
];

const alerts: AlertItem[] = [
  { text: 'Aprovações pendentes: 4', tone: 'warning', status: 'Atenção' },
  { text: 'Estoque crítico: PEBD 25 micras', tone: 'danger', status: 'Crítico' },
  {
    text: 'Manutenção: Rebobinadeira 02 (preventiva vencida)',
    tone: 'warning',
    status: 'Atenção',
  },
  { text: 'NF-e rejeitadas hoje: 1', tone: 'danger', status: 'Crítico' },
];

const activities: ActivityItem[] = [
  { text: 'OP #1045 iniciada na Extrusora 01', time: 'há 10 min' },
  { text: 'Pedido #889 aprovado - Cliente: MMC', time: 'há 1h' },
  { text: 'Compra #332 recebida - Fornecedor: resina', time: 'há 2h' },
];

const stoppages: StoppageItem[] = [
  { machine: 'Extrusora 01', type: 'Setup', duration: '35 min', minutes: 35 },
  { machine: 'Impressora 02', type: 'Quebra', duration: '12 min', minutes: 12 },
  { machine: 'Rebobinadeira 01', type: 'Falta MP', duration: '18 min', minutes: 18 },
];

export const dashboardService = {
  getNavItems: () => navItems,
  getCreateActions: () => createActions,
  getKpis: () => kpis,
  getChartData: () => ({ data6: chartData6, data12: chartData12 }),
  getTopProducts: () => topProducts,
  getAlerts: () => alerts,
  getActivities: () => activities,
  getStoppages: () => stoppages,
};
