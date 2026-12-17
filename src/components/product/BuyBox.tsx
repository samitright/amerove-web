import type { ProductWithSeller } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CheckIcon } from "./VerifiedBadge";
import { MapPinIcon } from "./MapPin";

// Cart and checkout are wired in build step 3 (Stripe Connect).
export function BuyBox({ product }: { product: ProductWithSeller }) {
  const days = product.seller.shipsInDays;
  return (
    <aside className="rounded-lg border border-sand p-4 lg:sticky lg:top-4">
      <div className="text-2xl font-semibold text-gray-900">{formatPrice(product.priceCents)}</div>
      <p className="mt-2 text-sm">
        <span className="text-ink underline decoration-sand underline-offset-4">FREE delivery.</span>{" "}
        <strong>Arrives in {days} {days === 1 ? "day" : "days"}</strong>
      </p>
      <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
        <MapPinIcon className="h-4 w-4" /> Ships from {product.seller.city}, {product.seller.stateCode}
      </p>
      <p className="mt-3 text-lg font-medium text-pine">In Stock</p>

      <form className="mt-3 space-y-2">
        <label className="flex items-center gap-2 text-sm">
          Qty:
          <select name="qty" defaultValue="1" className="rounded-md border border-gray-300 bg-gray-50 px-2 py-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <button type="button" className="w-full rounded-full bg-brick py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-brick-dark">
          Add to Cart
        </button>
        <button type="button" className="w-full rounded-full bg-ink py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-ink-soft">
          Buy Now
        </button>
      </form>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-gray-600">
        <dt>Made by</dt>
        <dd className="text-ink underline decoration-sand underline-offset-4">{product.seller.shopName}</dd>
        <dt>Made in</dt>
        <dd>{product.seller.state}, USA</dd>
        <dt>Returns</dt>
        <dd>30-day returns</dd>
      </dl>

      <div className="mt-4 rounded-md bg-pine/5 p-3 text-xs text-pine ring-1 ring-pine/20">
        <p className="flex items-center gap-1 font-semibold">
          <CheckIcon className="h-4 w-4 text-pine" /> Money-Back Guarantee
        </p>
        <p className="mt-1">If it&apos;s not US-made, you get a full refund.</p>
      </div>
    </aside>
  );
}
