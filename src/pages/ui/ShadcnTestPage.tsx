import { Button } from '@/components/ui/button';

export function ShadcnTestPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-16">
      <h1 className="font-display text-2xl font-semibold">Shadcn UI</h1>
      <p className="mt-2 text-sm text-muted-foreground">Tela de teste do shadcn/ui.</p>
      <Button className="mt-6" variant="primary">
        Botao shadcn
      </Button>
    </div>
  );
}

