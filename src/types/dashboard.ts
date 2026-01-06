export type NavItem = {
  label: string;
  items: string[];
  active?: boolean;
};

export type Kpi = {
  title: string;
  value: string;
  change?: string;
  badge?: string;
  tone?: 'positive' | 'warning' | 'danger';
};

export type ChartItem = {
  label: string;
  value: number;
};

export type ProductItem = {
  product: string;
  client: string;
  revenue: string;
};

export type AlertItem = {
  text: string;
  tone: 'danger' | 'warning' | 'ok';
  status: string;
};

export type ActivityItem = {
  text: string;
  time: string;
};

export type StoppageItem = {
  machine: string;
  type: string;
  duration: string;
  minutes: number;
};
