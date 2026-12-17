// Mock implementation of the storefront data API.
import type { DataSource } from "./source";
import { categories, products, reviews, sellers } from "./mock-data";
import type { ProductWithSeller, StateSummary } from "@/lib/types";

function withSeller(p: (typeof products)[number]): ProductWithSeller {
  const seller = sellers.find((s) => s.id === p.sellerId);
  if (!seller) throw new Error(`Mock data: seller ${p.sellerId} not found`);
  return { ...p, seller };
}

export const mockSource: DataSource = {
  async listCategories() {
    return categories;
  },

  async listBestSellers(limit = 8) {
    return [...products]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, limit)
      .map(withSeller);
  },

  async listProductsByState(stateCode, limit = 4) {
    return products
      .map(withSeller)
      .filter((p) => p.seller.stateCode === stateCode)
      .slice(0, limit);
  },

  async listStates() {
    const map = new Map<string, StateSummary>();
    for (const s of sellers) {
      const cur = map.get(s.stateCode);
      if (cur) cur.makerCount += 1;
      else map.set(s.stateCode, { state: s.state, stateCode: s.stateCode, makerCount: 1 });
    }
    return [...map.values()].sort((a, b) => a.state.localeCompare(b.state));
  },

  async listFeaturedMakers(limit = 3) {
    return sellers.filter((s) => s.verified).slice(0, limit);
  },

  async listProductHandles() {
    return products.map((p) => p.handle);
  },

  async getProduct(handle) {
    const p = products.find((x) => x.handle === handle);
    return p ? withSeller(p) : null;
  },

  async listProductsBySeller(sellerId, excludeId, limit = 4) {
    return products
      .filter((p) => p.sellerId === sellerId && p.id !== excludeId)
      .slice(0, limit)
      .map(withSeller);
  },

  async listReviews(productId) {
    return reviews.filter((r) => r.productId === productId);
  },

  async listProducts(filter = {}) {
    const words = (filter.q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    return products
      .map(withSeller)
      .filter((p) => !filter.category || p.category === filter.category)
      .filter((p) => !filter.stateCode || p.seller.stateCode === filter.stateCode)
      .filter((p) => !filter.sellerId || p.sellerId === filter.sellerId)
      .filter((p) => {
        if (!words.length) return true;
        const text = [p.title, p.description, p.category, p.seller.shopName, p.seller.firstName, p.seller.state, p.seller.city, ...p.highlights]
          .join(" ")
          .toLowerCase();
        return words.every((w) => text.includes(w));
      });
  },

  async listSellers() {
    return sellers;
  },

  async getSeller(handle) {
    return sellers.find((s) => s.handle === handle) ?? null;
  },
};
