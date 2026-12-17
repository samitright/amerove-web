import type { ProductWithSeller } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "./SectionHeading";

export function BestSellers({ products }: { products: ProductWithSeller[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12">
      <SectionHeading title="Best Sellers" href="/best-sellers" />
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
