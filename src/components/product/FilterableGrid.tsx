"use client";
import { useMemo, useState } from "react";
import type { ProductWithSeller } from "@/lib/types";
import { ProductGrid } from "./ProductGrid";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a: ProductWithSeller, b: ProductWithSeller) => a.priceCents - b.priceCents },
  "price-desc": { label: "Price: high to low", fn: (a: ProductWithSeller, b: ProductWithSeller) => b.priceCents - a.priceCents },
  rating: { label: "Highest rated", fn: (a: ProductWithSeller, b: ProductWithSeller) => b.rating - a.rating },
  reviews: { label: "Most reviewed", fn: (a: ProductWithSeller, b: ProductWithSeller) => b.reviewCount - a.reviewCount },
} as const;
type SortKey = keyof typeof SORTS;

const PRICES = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "u25", label: "Under $25", min: 0, max: 2500 },
  { id: "25-50", label: "$25 to $50", min: 2500, max: 5000 },
  { id: "50-100", label: "$50 to $100", min: 5000, max: 10000 },
  { id: "100", label: "$100 and up", min: 10000, max: Infinity },
];

export function FilterableGrid({ products, emptyText }: { products: ProductWithSeller[]; emptyText?: string }) {
  const [sort, setSort] = useState<SortKey>("featured");
  const [state, setState] = useState("all");
  const [price, setPrice] = useState("any");
  const [fourUp, setFourUp] = useState(false);
  const [fast, setFast] = useState(false);

  const states = useMemo(
    () => [...new Map(products.map((p) => [p.seller.stateCode, p.seller.state])).entries()].sort((a, b) => a[1].localeCompare(b[1])),
    [products],
  );

  const shown = useMemo(() => {
    const pr = PRICES.find((x) => x.id === price) ?? PRICES[0];
    return products
      .filter((p) => state === "all" || p.seller.stateCode === state)
      .filter((p) => p.priceCents >= pr.min && p.priceCents < pr.max)
      .filter((p) => !fourUp || p.rating >= 4.5)
      .filter((p) => !fast || p.seller.shipsInDays <= 3)
      .sort(SORTS[sort].fn);
  }, [products, sort, state, price, fourUp, fast]);

  const active = state !== "all" || price !== "any" || fourUp || fast;
  const select = "h-9 rounded-md border border-sand bg-white px-2 text-sm text-ink focus:border-ink focus:outline-none";

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <aside aria-label="Filters" className="space-y-5 text-sm lg:sticky lg:top-4 lg:self-start">
        <div className="flex items-center justify-between lg:block">
          <p className="font-semibold text-ink">Filter</p>
          {active && (
            <button type="button" onClick={() => { setState("all"); setPrice("any"); setFourUp(false); setFast(false); }} className="text-xs text-ink/70 underline underline-offset-4 lg:mt-1">
              Clear all
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink/70">Made in</span>
            <select value={state} onChange={(e) => setState(e.target.value)} className={select}>
              <option value="all">Any state</option>
              {states.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink/70">Price</span>
            <select value={price} onChange={(e) => setPrice(e.target.value)} className={select}>
              {PRICES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 self-end pb-2 lg:self-auto lg:pb-0">
            <input type="checkbox" checked={fourUp} onChange={(e) => setFourUp(e.target.checked)} className="h-4 w-4 accent-ink" />
            <span>4.5 stars and up</span>
          </label>
          <label className="flex items-center gap-2 self-end pb-2 lg:self-auto lg:pb-0">
            <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} className="h-4 w-4 accent-ink" />
            <span>Arrives in 3 days or less</span>
          </label>
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink/70" aria-live="polite">{shown.length} {shown.length === 1 ? "result" : "results"}</p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink/70">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={select}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </label>
        </div>
        <ProductGrid products={shown} emptyText={active ? "Nothing matches these filters." : emptyText} cols3 />
      </div>
    </div>
  );
}
