"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { addToCart, type CartLine } from "./cart-store";

export function ProductBuyControls({ line }: { line: Omit<CartLine, "qty"> }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const router = useRouter();
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-12 items-center rounded-full border-2 border-ink">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-full px-4 text-xl font-bold text-ink disabled:opacity-30" disabled={qty <= 1}>−</button>
          <span className="w-6 text-center font-bold text-ink" aria-live="polite">{qty}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="h-full px-4 text-xl font-bold text-ink">+</button>
        </div>
        <button
          type="button"
          onClick={() => {
            addToCart(line, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 1500);
          }}
          className="h-12 flex-1 rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink-soft"
        >
          <span aria-live="polite">{added ? "Added to cart ✓" : "Add to Cart"}</span>
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          addToCart(line, qty);
          router.push("/cart");
        }}
        className="mt-3 h-12 w-full rounded-full border-2 border-ink font-semibold text-ink hover:bg-ink hover:text-white"
      >
        Buy Now
      </button>
    </div>
  );
}
