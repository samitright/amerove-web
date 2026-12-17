"use client";
import Link from "next/link";
import { useCart, setQty, removeFromCart } from "./cart-store";
import { formatPrice } from "@/lib/format";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import type { CategorySlug } from "@/lib/types";

export function CartView() {
  const lines = useCart();
  const subtotal = lines.reduce((n, l) => n + l.priceCents * l.qty, 0);
  const count = lines.reduce((n, l) => n + l.qty, 0);

  if (!lines.length) {
    return (
      <div className="rounded-3xl bg-cream px-6 py-16 text-center">
        <p className="font-display text-2xl font-bold text-ink">Your cart is empty</p>
        <p className="mt-2 text-ink/70">Find something made by an American maker.</p>
        <Link href="/categories" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ink-soft">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-sand border-y border-sand">
        {lines.map((l) => (
          <li key={l.productId} className="flex gap-4 py-5">
            <Link href={`/p/${l.handle}`} className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-cream text-ink">
              <CategoryIcon slug={l.category as CategorySlug} className="h-10 w-10" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <Link href={`/p/${l.handle}`} className="font-semibold text-ink hover:text-brick">{l.title}</Link>
              <p className="text-sm text-ink/70">By {l.sellerName} — {l.sellerState}</p>
              <div className="mt-auto flex items-center gap-4 pt-2">
                <div className="flex h-9 items-center rounded-full border border-sand">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty(l.productId, l.qty - 1)} disabled={l.qty <= 1} className="h-full px-3 font-bold text-ink disabled:opacity-30">−</button>
                  <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty(l.productId, l.qty + 1)} className="h-full px-3 font-bold text-ink">+</button>
                </div>
                <button type="button" onClick={() => removeFromCart(l.productId)} className="text-sm text-ink/70 underline underline-offset-4 hover:text-brick">
                  Remove
                </button>
              </div>
            </div>
            <p className="font-display text-lg font-bold text-ink">{formatPrice(l.priceCents * l.qty)}</p>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-3xl bg-cream p-6">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Items ({count})</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd>Free</dd></div>
          <div className="flex justify-between border-t border-sand pt-3 font-display text-lg font-bold text-ink"><dt>Total</dt><dd>{formatPrice(subtotal)}</dd></div>
        </dl>
        <button type="button" disabled className="mt-5 h-12 w-full cursor-not-allowed rounded-full bg-ink/40 font-semibold text-white">
          Checkout opens soon
        </button>
        <p className="mt-3 text-center text-xs text-ink/60">
          We&apos;re onboarding our first makers. Secure checkout is coming next.
        </p>
      </aside>
    </div>
  );
}
