"use client";
import { useState } from "react";
import { addToCart, type CartLine } from "./cart-store";

export function AddToCartButton({
  line,
  qty = 1,
  label = "Add",
  className,
}: {
  line: Omit<CartLine, "qty">;
  qty?: number;
  label?: string;
  className: string;
}) {
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      aria-label={label === "Add" ? `Add ${line.title} to cart` : undefined}
      className={className}
      onClick={() => {
        addToCart(line, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
    >
      <span aria-live="polite">{added ? "Added ✓" : label}</span>
    </button>
  );
}
