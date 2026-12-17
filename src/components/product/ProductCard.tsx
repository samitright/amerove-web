import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { Stars } from "./Stars";
import { VerifiedBadge } from "./VerifiedBadge";

export function ProductCard({ product }: { product: ProductWithSeller }) {
  const href = `/p/${product.handle}`;
  return (
    <article className="flex flex-col rounded-lg border border-gray-200 bg-white p-3 transition hover:shadow-md">
      <Link href={href} className="mb-3 block overflow-hidden rounded-md">
        <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
      </Link>
      <Link href={href} className="line-clamp-2 font-medium text-gray-900 hover:text-[#c7511f]">
        {product.title}
      </Link>
      <Link href={`/makers/${product.seller.handle}`} className="mt-1 text-sm text-gray-600 hover:underline">
        By {product.seller.firstName} — {product.seller.state}
      </Link>
      <div className="mt-1">
        <Stars rating={product.rating} count={product.reviewCount} />
      </div>
      <div className="mt-1 text-xl font-semibold text-gray-900">{formatPrice(product.priceCents)}</div>
      {product.verifiedUsMade && (
        <div className="mt-1">
          <VerifiedBadge />
        </div>
      )}
      {/* Cart is wired in build step 3 */}
      <button
        type="button"
        className="mt-3 w-full rounded-full bg-[#ffd814] py-2 text-sm font-medium text-gray-900 hover:bg-[#f7ca00] focus-visible:outline-2 focus-visible:outline-[#c7511f]"
      >
        Add to Cart
      </button>
    </article>
  );
}
