export function Stars({ rating, count }: { rating: number; count?: number }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="relative inline-block leading-none text-gray-300" aria-label={`${rating} out of 5 stars`}>
        ★★★★★
        <span className="absolute inset-0 overflow-hidden text-brass" style={{ width: `${pct}%` }} aria-hidden>
          ★★★★★
        </span>
      </span>
      {count !== undefined && <span className="text-ink underline decoration-sand underline-offset-4">{count.toLocaleString("en-US")}</span>}
    </div>
  );
}
