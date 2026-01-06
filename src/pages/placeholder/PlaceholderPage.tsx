type PlaceholderPageProps = {
  title: string;
  description?: string;
};

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-[960px] px-8 py-16">
      <h1 className="font-display text-3xl font-semibold">{title}</h1>
      {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
      <div className="mt-8 rounded-2xl border border-border/40 bg-card p-6 shadow-sm dark:border-border/20 dark:bg-card/80 dark:shadow-card">
        <p className="text-sm text-muted-foreground">Pagina em construcao.</p>
      </div>
    </div>
  );
}
