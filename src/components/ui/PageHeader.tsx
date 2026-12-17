export function PageHeader({ kicker, title, intro }: { kicker?: string; title: string; intro?: React.ReactNode }) {
  return (
    <header className="mb-8">
      {kicker && <p className="text-sm font-semibold uppercase tracking-widest text-ink/60">{kicker}</p>}
      <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
      {intro && <div className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/75">{intro}</div>}
    </header>
  );
}

export function Page({ children, narrow = false }: { children: React.ReactNode; narrow?: boolean }) {
  return <div className={`mx-auto px-4 py-10 ${narrow ? "max-w-3xl" : "max-w-7xl"}`}>{children}</div>;
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-4 text-ink/85 leading-relaxed [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink">
      {children}
    </div>
  );
}
