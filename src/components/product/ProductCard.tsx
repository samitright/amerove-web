import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Stars";
import { MakerChip } from "./MakerChip";
import { CheckIcon } from "./VerifiedBadge";

export function ProductCard({ product }: { product: ProductWithSeller }) {
  const href = `/p/${product.handle}`;
  return (
    <article className="group flex flex-col">
      <Link href={href} className="relative mb-3 block overflow-hidden rounded-2xl ring-1 ring-sand">
        <div className="transition duration-300 group-hover:scale-[1.03]">
          <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
        </div>
        {product.verifiedUsMade && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-pine shadow-sm">
            <CheckIcon className="h-3.5 w-3.5" /> Verified US Made
          </span>
        )}
      </Link>
      <MakerChip seller={product.seller} />
      <Link href={href} className="mt-1.5 line-clamp-2 font-semibold text-ink hover:text-brick">
        {product.title}
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
        <div className="flex flex-col">
          <span className="font-display text-xl font-black text-ink">{formatPrice(product.priceCents)}</span>
          <Rating rating={product.rating} count={product.reviewCount} />
        </div>
        {/* Cart is wired in build step 3 */}
        <button
          type="button"
          aria-label={`Add ${product.title} to cart`}
          className="rounded-full bg-brick px-4 py-2 text-sm font-bold text-white hover:bg-brick-dark focus-visible:outline-2 focus-visible:outline-brick"
        >
          Add
        </button>
      </div>
    </article>
  );
}
