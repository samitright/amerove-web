"use client";
import { useCart } from "./cart-store";

export function CartCount() {
  const count = useCart().reduce((n, l) => n + l.qty, 0);
  return (
    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brick px-1 text-[11px] font-bold text-white" aria-label={`${count} items in cart`}>
      {count}
    </span>
  );
}
