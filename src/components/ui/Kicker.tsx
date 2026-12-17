// Small typewriter-style label with a red rule, e.g. "— VERIFIED AMERICAN MAKERS ONLY"
export function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${light ? "text-cream/80" : "text-brick"}`}>
      <span aria-hidden className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}
