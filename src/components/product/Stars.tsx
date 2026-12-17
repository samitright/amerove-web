// Compact rating: "★ 4.8 (312)"
export function Rating({ rating, count, className = "" }: { rating: number; count?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-sm ${className}`} aria-label={`Rated ${rating} out of 5${count ? ` by ${count} buyers` : ""}`}>
      <span className="text-brass" aria-hidden>★</span>
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-ink/60">({count.toLocaleString("en-US")})</span>}
    </span>
  );
}

// Five stars, for individual reviews
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-brass tracking-tight" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(Math.round(rating))}
      <span className="text-sand">{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}
