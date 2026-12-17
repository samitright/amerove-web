import type { ProductWithSeller } from "@/lib/types";
import { CheckIcon } from "./VerifiedBadge";
import { MapPinIcon } from "./MapPin";
import { ProductBuyControls } from "@/components/cart/ProductBuyControls";
import { toCartLine } from "@/lib/cart-line";

export function BuyBox({ product }: { product: ProductWithSeller }) {
  const days = product.seller.shipsInDays;
  return (
    <div>
      <ProductBuyControls line={toCartLine(product)} />

      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <li className="flex items-start gap-2 rounded-xl bg-cream p-3">
          <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brick" />
          <span>Ships from {product.seller.city}, {product.seller.stateCode}. <strong>Arrives in {days} days.</strong></span>
        </li>
        <li className="flex items-start gap-2 rounded-xl bg-cream p-3">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
          <span><strong>Not US-made?</strong> Full refund, guaranteed.</span>
        </li>
        <li className="flex items-start gap-2 rounded-xl bg-cream p-3">
          <span aria-hidden className="mt-0.5 shrink-0 text-lg leading-none text-brick">★</span>
          <span>Free shipping. 30-day returns.</span>
        </li>
      </ul>
    </div>
  );
}
