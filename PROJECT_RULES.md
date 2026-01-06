# ERP Topflex - Regras Oficiais de Desenvolvimento

## Stack oficial
- React 18 + TypeScript + Vite
- Tailwind CSS v3
- shadcn/ui para componentes de UI
- lucide-react para icones

## Regras obrigatorias
- Manter o projeto em React + TypeScript + Vite; nao migrar stack sem aprovacao explicita.
- Usar somente Tailwind CSS para estilos; nao introduzir CSS tradicional fora dos tokens globais.
- UI baseada exclusivamente em shadcn/ui; nao adicionar outras bibliotecas de UI.
- Icones exclusivamente de lucide-react; nao importar outras bibliotecas de icones.
- Preservar arquitetura profissional (pages, components, layouts, services, hooks, app).
- Evitar refatoracoes fora do escopo solicitado.
- Manter compatibilidade com ambientes Linux (case-sensitive).

## Regras de UI/UX
- Seguir o padrao visual corporativo do ERP Topflex.
- Evitar efeitos exagerados (glow, blur, gradientes fortes).
- Preferir contrastes claros, hierarquia visual limpa e legibilidade.
- Componentes de UI devem usar tokens do shadcn/ui e classes Tailwind.

## Regras para icones
- Sempre importar icones de lucide-react.
- Tamanho padrao 16px a 20px, ajustando apenas quando necessario.
- Nao usar SVGs externos ou imagens para icones.

## Regras de organizacao de pastas e componentes
- Componentes do shadcn/ui devem ficar em `src/components/ui`.
- Componentes de layout em `src/layouts`.
- Paginas em `src/pages`.
- Utilitarios e helpers em `src/lib` ou `src/utils`.
- Nao mover arquivos sem necessidade e sem atualizar imports.

## Regras para dark/light mode
- Dark mode e light mode devem funcionar de forma consistente.
- Ajustes de tema devem ocorrer via tokens (CSS variables) no `src/index.css`.
- Nao criar estilos customizados fora do sistema de tokens.
- Dark mode nao deve ser degradado por ajustes no light mode.

## Observacoes finais
Estas regras sao obrigatorias e devem ser seguidas por humanos e por IA ao modificar o projeto. Qualquer excecao precisa de aprovacao explicita.
