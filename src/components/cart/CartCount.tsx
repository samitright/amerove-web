"use client";
import { useCart } from "./cart-store";

export function CartCount() {
  const count = useCart().reduce((n, l) => n + l.qty, 0);
  return (
    <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-ink" aria-label={`${count} items in cart`}>
      {count}
    </span>
  );
}
