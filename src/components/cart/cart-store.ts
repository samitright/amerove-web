"use client";
// Browser-only cart kept in localStorage. Replaced by a Medusa cart in step 3/6.
import { useSyncExternalStore } from "react";

export interface CartLine {
  productId: string;
  handle: string;
  title: string;
  priceCents: number;
  category: string;
  sellerName: string;
  sellerState: string;
  qty: number;
}

const KEY = "amerove-cart-v1";
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;
const EMPTY: CartLine[] = [];

function read(): CartLine[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[];
  } catch {
    cache = [];
  }
  return cache;
}

function write(lines: CartLine[]) {
  cache = lines;
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToCart(line: Omit<CartLine, "qty">, qty = 1) {
  const lines = [...read()];
  const i = lines.findIndex((l) => l.productId === line.productId);
  if (i >= 0) lines[i] = { ...lines[i], qty: Math.min(99, lines[i].qty + qty) };
  else lines.push({ ...line, qty });
  write(lines);
}

export function setQty(productId: string, qty: number) {
  write(read().map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)));
}

export function removeFromCart(productId: string) {
  write(read().filter((l) => l.productId !== productId));
}

export function clearCart() {
  write([]);
}
