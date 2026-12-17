import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Stars";
import { CheckIcon } from "./VerifiedBadge";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { toCartLine } from "@/lib/cart-line";

export function ProductCard({ product }: { product: ProductWithSeller }) {
  const href = `/p/${product.handle}`;
  const s = product.seller;
  return (
    <article className="group flex flex-col rounded-lg border border-sand bg-white p-3 transition hover:border-ink/40 hover:shadow-sm">
      <Link href={href} className="relative block overflow-hidden rounded-md">
        <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
        {product.verifiedUsMade && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-white/95 px-1.5 py-0.5 text-xs font-medium text-pine ring-1 ring-sand">
            <CheckIcon className="h-3 w-3" /> Verified US Made
          </span>
        )}
      </Link>
      <p className="mt-3 text-xs font-medium text-ink/55">
        {s.city}, {s.stateCode}
      </p>
      <Link href={`/makers/${s.handle}`} className="text-xs font-medium text-ink/70 hover:text-brick">
        By {s.firstName} · {s.shopName}
      </Link>
      <Link href={href} className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-ink hover:text-brick">
        {product.title}
      </Link>
      <div className="mt-1">
        <Rating rating={product.rating} count={product.reviewCount} />
      </div>
      <p className="mt-1 text-xs text-ink/65">
        Free shipping · <span className="font-medium text-ink">arrives in {s.shipsInDays} days</span>
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <span className="font-display text-xl font-bold text-ink">{formatPrice(product.priceCents)}</span>
        <AddToCartButton
          line={toCartLine(product)}
          label="+ Add"
          className="rounded-md bg-ink px-3 py-1.5 text-sm font-semibold text-cream hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-brick"
        />
      </div>
    </article>
  );
}
