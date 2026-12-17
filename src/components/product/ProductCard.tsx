import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { Stars } from "./Stars";
import { VerifiedBadge } from "./VerifiedBadge";

export function ProductCard({ product }: { product: ProductWithSeller }) {
  const href = `/p/${product.handle}`;
  return (
    <article className="group flex flex-col">
      <Link href={href} className="mb-3 block overflow-hidden rounded-2xl ring-1 ring-sand">
        <div className="transition duration-300 group-hover:scale-[1.03]">
          <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
        </div>
      </Link>
      <VerifiedBadge />
      <Link href={href} className="mt-1 line-clamp-2 font-medium text-ink hover:text-brick">
        {product.title}
      </Link>
      <Link href={`/makers/${product.seller.handle}`} className="mt-0.5 text-sm text-ink/70 hover:text-brick">
        By {product.seller.firstName} — {product.seller.state}
      </Link>
      <div className="mt-1">
        <Stars rating={product.rating} count={product.reviewCount} />
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <span className="font-display text-xl font-black text-ink">{formatPrice(product.priceCents)}</span>
        {/* Cart is wired in build step 3 */}
        <button
          type="button"
          className="rounded-full bg-brick px-4 py-2 text-sm font-bold text-white hover:bg-brick-dark focus-visible:outline-2 focus-visible:outline-brick"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
