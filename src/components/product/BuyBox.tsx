import type { ProductWithSeller } from "@/lib/types";
import { CheckIcon } from "./VerifiedBadge";
import { MapPinIcon } from "./MapPin";

// Cart and checkout are wired in build step 3 (Stripe Connect).
export function BuyBox({ product }: { product: ProductWithSeller }) {
  const days = product.seller.shipsInDays;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {/* Quantity stepper (static until the cart exists) */}
        <div className="flex h-12 items-center rounded-full border-2 border-ink">
          <button type="button" aria-label="Decrease quantity" className="h-full px-4 text-xl font-bold text-ink">−</button>
          <span className="w-6 text-center font-bold text-ink" aria-live="polite">1</span>
          <button type="button" aria-label="Increase quantity" className="h-full px-4 text-xl font-bold text-ink">+</button>
        </div>
        <button type="button" className="h-12 flex-1 rounded-full bg-brick px-6 font-bold uppercase tracking-wide text-white hover:bg-brick-dark">
          Add to Cart
        </button>
      </div>
      <button type="button" className="mt-3 h-12 w-full rounded-full border-2 border-ink font-bold uppercase tracking-wide text-ink hover:bg-ink hover:text-white">
        Buy Now
      </button>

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
