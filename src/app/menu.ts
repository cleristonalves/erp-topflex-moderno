import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  ArrowLeftRight,
  BadgeCheck,
  Boxes,
  BookOpen,
  Building2,
  Calculator,
  ChartLine,
  CircleCheck,
  CirclePause,
  ClipboardCheck,
  Factory,
  FileBadge,
  FileInput,
  FilePlus,
  FileSearch,
  Handshake,
  LayoutDashboard,
  Layers,
  Package,
  Plug,
  Receipt,
  Scale,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Table,
  Tag,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';

export type MenuLinkItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  favoritable: boolean;
  creatable?: boolean;
  createHref?: string;
};

export type MenuSection = {
  title: string;
  items: MenuLinkItem[];
};

export type MenuGroup = {
  label: string;
  href?: string;
  sections?: MenuSection[];
};

export const menuConfig: MenuGroup[] = [
  {
    label: 'Inicio',
    href: '/dashboard',
    sections: [
      {
        title: 'Visao geral',
        items: [
          {
            title: 'Dashboard',
            description: 'Resumo operacional do dia.',
            href: '/dashboard',
            id: 'dashboard',
            favoritable: false,
            icon: LayoutDashboard,
          },
          {
            title: 'Indicadores',
            description: 'KPIs e metricas estrategicas.',
            href: '/indicadores',
            id: 'indicadores',
            favoritable: false,
            icon: ChartLine,
          },
        ],
      },
    ],
  },
  {
    label: 'Operacoes',
    sections: [
      {
        title: 'Producao',
        items: [
          {
            title: 'Ordens de Producao (OP)',
            description: 'Planeje e acompanhe as OPs.',
            href: '/operacoes/ordens-producao',
            id: 'operacoes-ordens-producao',
            favoritable: true,
            creatable: true,
            createHref: '/operacoes/ordens-producao/novo',
            icon: Factory,
          },
          {
            title: 'Apontamentos (producao)',
            description: 'Registre producao e tempos.',
            href: '/operacoes/apontamentos',
            id: 'operacoes-apontamentos',
            favoritable: true,
            icon: ClipboardCheck,
          },
          {
            title: 'Paradas de Maquina',
            description: 'Controle paradas e motivos.',
            href: '/operacoes/paradas-maquina',
            id: 'operacoes-paradas-maquina',
            favoritable: true,
            icon: CirclePause,
          },
          {
            title: 'Qualidade (inspecoes)',
            description: 'Inspecoes e nao conformidades.',
            href: '/operacoes/qualidade',
            id: 'operacoes-qualidade',
            favoritable: true,
            icon: BadgeCheck,
          },
        ],
      },
      {
        title: 'Estoque / Compras',
        items: [
          {
            title: 'Estoque MP (materia-prima)',
            description: 'Saldo e consumo de insumos.',
            href: '/operacoes/estoque-mp',
            id: 'operacoes-estoque-mp',
            favoritable: true,
            icon: Boxes,
          },
          {
            title: 'Estoque PA (produto acabado)',
            description: 'Disponivel para expedicao.',
            href: '/operacoes/estoque-pa',
            id: 'operacoes-estoque-pa',
            favoritable: true,
            icon: Package,
          },
          {
            title: 'Movimentacoes / WMS',
            description: 'Transferencias e inventarios.',
            href: '/operacoes/movimentacoes-wms',
            id: 'operacoes-movimentacoes-wms',
            favoritable: true,
            creatable: true,
            createHref: '/operacoes/movimentacoes-wms/novo',
            icon: ArrowLeftRight,
          },
          {
            title: 'Solicitacao de Compras',
            description: 'Pedidos internos de compra.',
            href: '/operacoes/solicitacoes-compras',
            id: 'operacoes-solicitacoes-compras',
            favoritable: true,
            creatable: true,
            createHref: '/operacoes/solicitacoes-compras/novo',
            icon: FilePlus,
          },
          {
            title: 'Pedidos de Compras',
            description: 'Acompanhe compras aprovadas.',
            href: '/operacoes/pedidos-compras',
            id: 'operacoes-pedidos-compras',
            favoritable: true,
            creatable: true,
            createHref: '/operacoes/pedidos-compras/novo',
            icon: ShoppingCart,
          },
        ],
      },
    ],
  },
  {
    label: 'Comercial',
    sections: [
      {
        title: 'Vendas',
        items: [
          {
            title: 'Orcamentos',
            description: 'Propostas e negociacoes.',
            href: '/comercial/orcamentos',
            id: 'comercial-orcamentos',
            favoritable: true,
            creatable: true,
            createHref: '/comercial/orcamentos/novo',
            icon: FilePlus,
          },
          {
            title: 'Pedidos de Venda',
            description: 'Gestao de pedidos.',
            href: '/comercial/pedidos-venda',
            id: 'comercial-pedidos-venda',
            favoritable: true,
            creatable: true,
            createHref: '/comercial/pedidos-venda/novo',
            icon: ShoppingBag,
          },
          {
            title: 'Tabela de Precos',
            description: 'Politica de precos e descontos.',
            href: '/comercial/tabela-precos',
            id: 'comercial-tabela-precos',
            favoritable: true,
            icon: Tag,
          },
          {
            title: 'CRM / Pipeline',
            description: 'Funil e oportunidades.',
            href: '/comercial/crm-pipeline',
            id: 'comercial-crm-pipeline',
            favoritable: true,
            icon: TrendingUp,
          },
        ],
      },
      {
        title: 'Clientes / Entregas',
        items: [
          {
            title: 'Cadastro de Clientes',
            description: 'Dados e limites comerciais.',
            href: '/comercial/clientes',
            id: 'comercial-clientes',
            favoritable: true,
            creatable: true,
            createHref: '/comercial/clientes/novo',
            icon: Users,
          },
          {
            title: 'Contratos / Condicoes',
            description: 'Termos e condicoes.',
            href: '/comercial/contratos',
            id: 'comercial-contratos',
            favoritable: true,
            icon: Handshake,
          },
          {
            title: 'Faturamento por Cliente',
            description: 'Receita por carteira.',
            href: '/comercial/faturamento-cliente',
            id: 'comercial-faturamento-cliente',
            favoritable: true,
            icon: ChartLine,
          },
          {
            title: 'Romaneios / Entregas',
            description: 'Expedicao e entregas.',
            href: '/comercial/romaneios',
            id: 'comercial-romaneios',
            favoritable: true,
            icon: Truck,
          },
        ],
      },
    ],
  },
  {
    label: 'Financeiro',
    sections: [
      {
        title: 'Caixa e Bancos',
        items: [
          {
            title: 'Contas a Receber',
            description: 'Titulos a receber.',
            href: '/financeiro/contas-receber',
            id: 'financeiro-contas-receber',
            favoritable: true,
            creatable: true,
            createHref: '/financeiro/contas-receber/novo',
            icon: Wallet,
          },
          {
            title: 'Contas a Pagar',
            description: 'Titulos a pagar.',
            href: '/financeiro/contas-pagar',
            id: 'financeiro-contas-pagar',
            favoritable: true,
            creatable: true,
            createHref: '/financeiro/contas-pagar/novo',
            icon: Receipt,
          },
          {
            title: 'Conciliacao Bancaria',
            description: 'Baixas e conciliacoes.',
            href: '/financeiro/conciliacao-bancaria',
            id: 'financeiro-conciliacao-bancaria',
            favoritable: true,
            icon: CircleCheck,
          },
          {
            title: 'Fluxo de Caixa',
            description: 'Projecao de caixa.',
            href: '/financeiro/fluxo-caixa',
            id: 'financeiro-fluxo-caixa',
            favoritable: true,
            icon: Activity,
          },
        ],
      },
      {
        title: 'Relatorios',
        items: [
          {
            title: 'DRE',
            description: 'Resultado do periodo.',
            href: '/financeiro/dre',
            id: 'financeiro-dre',
            favoritable: true,
            icon: FileBadge,
          },
          {
            title: 'Centro de Custos',
            description: 'Custos por area.',
            href: '/financeiro/centro-custos',
            id: 'financeiro-centro-custos',
            favoritable: true,
            icon: Layers,
          },
          {
            title: 'Analises (margem, custos)',
            description: 'Margem e desempenho.',
            href: '/financeiro/analises',
            id: 'financeiro-analises',
            favoritable: true,
            icon: ChartLine,
          },
          {
            title: 'Orcamento',
            description: 'Planejamento anual.',
            href: '/financeiro/orcamento',
            id: 'financeiro-orcamento',
            favoritable: true,
            icon: Calculator,
          },
        ],
      },
    ],
  },
  {
    label: 'Fiscal',
    sections: [
      {
        title: 'Documentos',
        items: [
          {
            title: 'NF-e Emitidas',
            description: 'Notas fiscais emitidas.',
            href: '/fiscal/nfe-emitidas',
            id: 'fiscal-nfe-emitidas',
            favoritable: true,
            creatable: true,
            createHref: '/fiscal/nfe-emitidas/novo',
            icon: FileInput,
          },
          {
            title: 'NF-e Recebidas',
            description: 'Entradas e conferencias.',
            href: '/fiscal/nfe-recebidas',
            id: 'fiscal-nfe-recebidas',
            favoritable: true,
            icon: FileInput,
          },
          {
            title: 'NFS-e (se aplicavel)',
            description: 'Servicos e notas.',
            href: '/fiscal/nfse',
            id: 'fiscal-nfse',
            favoritable: true,
            icon: FileInput,
          },
          {
            title: 'CT-e / MDF-e',
            description: 'Transporte e manifestos.',
            href: '/fiscal/cte-mdfe',
            id: 'fiscal-cte-mdfe',
            favoritable: true,
            icon: Truck,
          },
        ],
      },
      {
        title: 'Apuracoes',
        items: [
          {
            title: 'Apuracao ICMS',
            description: 'Impostos e apuracao.',
            href: '/fiscal/apuracao-icms',
            id: 'fiscal-apuracao-icms',
            favoritable: true,
            icon: Scale,
          },
          {
            title: 'SPED / Obrigacoes',
            description: 'Entregas obrigatorias.',
            href: '/fiscal/sped',
            id: 'fiscal-sped',
            favoritable: true,
            icon: BookOpen,
          },
          {
            title: 'CFOP / CST',
            description: 'Tabelas fiscais.',
            href: '/fiscal/cfop-cst',
            id: 'fiscal-cfop-cst',
            favoritable: true,
            icon: Table,
          },
          {
            title: 'Regras fiscais',
            description: 'Parametros e validacoes.',
            href: '/fiscal/regras-fiscais',
            id: 'fiscal-regras-fiscais',
            favoritable: true,
            icon: ShieldCheck,
          },
        ],
      },
    ],
  },
  {
    label: 'Gestao',
    sections: [
      {
        title: 'Cadastros e Pessoas',
        items: [
          {
            title: 'Usuarios e Permissoes',
            description: 'Acesso e perfis.',
            href: '/gestao/usuarios-permissoes',
            id: 'gestao-usuarios-permissoes',
            favoritable: true,
            icon: Users,
          },
          {
            title: 'Setores / Maquinas',
            description: 'Estrutura fabril.',
            href: '/gestao/setores-maquinas',
            id: 'gestao-setores-maquinas',
            favoritable: true,
            icon: Factory,
          },
          {
            title: 'Produtos (SKUs)',
            description: 'Catalogo e itens.',
            href: '/gestao/produtos',
            id: 'gestao-produtos',
            favoritable: true,
            creatable: true,
            createHref: '/gestao/produtos/novo',
            icon: Package,
          },
          {
            title: 'Fornecedores',
            description: 'Cadastro e homologacao.',
            href: '/gestao/fornecedores',
            id: 'gestao-fornecedores',
            favoritable: true,
            creatable: true,
            createHref: '/gestao/fornecedores/novo',
            icon: Building2,
          },
        ],
      },
      {
        title: 'Configuracoes',
        items: [
          {
            title: 'Parametros do Sistema',
            description: 'Preferencias e regras.',
            href: '/gestao/parametros',
            id: 'gestao-parametros',
            favoritable: true,
            icon: Settings,
          },
          {
            title: 'Integracoes (n8n, APIs)',
            description: 'Conectores e APIs.',
            href: '/gestao/integracoes',
            id: 'gestao-integracoes',
            favoritable: true,
            icon: Plug,
          },
          {
            title: 'Auditoria / Logs',
            description: 'Eventos e historico.',
            href: '/gestao/auditoria-logs',
            id: 'gestao-auditoria-logs',
            favoritable: true,
            icon: FileSearch,
          },
          {
            title: 'Backup / Seguranca',
            description: 'Copias e politicas.',
            href: '/gestao/backup-seguranca',
            id: 'gestao-backup-seguranca',
            favoritable: true,
            icon: Shield,
          },
        ],
      },
    ],
  },
];

export const menuItems = menuConfig.flatMap((group) =>
  (group.sections ?? []).flatMap((section) => section.items)
);

export const menuRoutes = menuItems.map((item) => ({
  title: item.title,
  description: item.description,
  href: item.href,
}));

export const menuCreateRoutes = menuItems
  .filter((item) => item.creatable && item.createHref)
  .map((item) => ({
    title: `Criar ${item.title}`,
    description: `Novo registro de ${item.title}.`,
    href: item.createHref as string,
  }));
