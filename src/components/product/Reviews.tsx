import type { Review } from "@/lib/types";
import { Stars } from "./Stars";

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function Reviews({ reviews, rating, reviewCount }: { reviews: Review[]; rating: number; reviewCount: number }) {
  // Star breakdown from the sample reviews shown (real numbers come from the backend later).
  const counts = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));
  return (
    <section id="reviews" className="grid gap-8 md:grid-cols-[280px_1fr]">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={rating} />
          <span className="font-medium">{rating.toFixed(1)} out of 5</span>
        </div>
        <p className="mt-1 text-sm text-gray-600">{reviewCount.toLocaleString("en-US")} ratings</p>
        <ul className="mt-4 space-y-2">
          {counts.map(({ n, c }) => {
            const pct = reviews.length ? Math.round((c / reviews.length) * 100) : 0;
            return (
              <li key={n} className="flex items-center gap-2 text-sm">
                <span className="w-12 text-[#007185]">{n} star</span>
                <span className="h-4 flex-1 overflow-hidden rounded bg-gray-200">
                  <span className="block h-full bg-[#ffa41c]" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-10 text-right text-gray-600">{pct}%</span>
              </li>
            );
          })}
        </ul>
      </div>
      <ul className="space-y-6">
        {reviews.map((r) => (
          <li key={r.id} className="border-b border-gray-200 pb-6 last:border-0">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-bold text-gray-700">
                {r.author[0]}
              </span>
              <span className="text-sm font-medium">{r.author}</span>
              <span className="text-sm text-gray-500">· {r.authorState}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={r.rating} />
              <span className="font-semibold text-gray-900">{r.title}</span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Reviewed on {dateFmt.format(new Date(r.date))}
              {r.verifiedPurchase && <span className="ml-2 font-semibold text-[#c7511f]">Verified Purchase</span>}
            </p>
            <p className="mt-2 text-sm text-gray-800">{r.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
