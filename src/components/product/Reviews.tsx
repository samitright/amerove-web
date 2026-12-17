import type { Review } from "@/lib/types";
import { Stars } from "./Stars";

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function Reviews({ reviews, rating, reviewCount }: { reviews: Review[]; rating: number; reviewCount: number }) {
  return (
    <section id="reviews">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase tracking-tight text-ink">
          <span aria-hidden className="text-2xl text-brick">★</span>What buyers say
        </h2>
        <p className="text-ink/70">
          <span className="font-display text-2xl font-black text-ink">{rating.toFixed(1)}</span> average from{" "}
          {reviewCount.toLocaleString("en-US")} buyers
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.id} className="flex flex-col rounded-2xl bg-cream p-5">
            <Stars rating={r.rating} />
            <p className="mt-2 font-semibold text-ink">“{r.title}”</p>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-ink/80">{r.body}</p>
            <p className="mt-4 text-xs text-ink/60">
              <span className="font-semibold text-ink">{r.author}</span>, {r.authorState} · {dateFmt.format(new Date(r.date))}
              {r.verifiedPurchase && <span className="ml-1 text-pine">· bought here</span>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
