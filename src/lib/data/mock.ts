// Mock implementation of the storefront data API.
import type { DataSource } from "./source";
import { categories, products, sellers } from "./mock-data";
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
};
