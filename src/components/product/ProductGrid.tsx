import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, emptyText = "No products here yet." }: { products: ProductWithSeller[]; emptyText?: string }) {
  if (!products.length) {
    return (
      <div className="rounded-3xl bg-cream px-6 py-14 text-center">
        <p className="font-display text-xl font-bold text-ink">{emptyText}</p>
        <p className="mt-2 text-ink/70">We&apos;re adding new American makers every week.</p>
        <Link href="/categories" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ink-soft">
          Browse all categories
        </Link>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
