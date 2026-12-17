import type { ProductWithSeller } from "@/lib/types";

export function toCartLine(p: ProductWithSeller) {
  return {
    productId: p.id,
    handle: p.handle,
    title: p.title,
    priceCents: p.priceCents,
    category: p.category,
    sellerName: p.seller.firstName,
    sellerState: p.seller.state,
  };
}
