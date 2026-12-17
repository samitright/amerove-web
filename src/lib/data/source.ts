// The contract every data backend must implement (mock today, Medusa later).
import type { Category, ProductWithSeller, Seller, StateSummary } from "@/lib/types";

export interface DataSource {
  listCategories(): Promise<Category[]>;
  listBestSellers(limit?: number): Promise<ProductWithSeller[]>;
  listProductsByState(stateCode: string, limit?: number): Promise<ProductWithSeller[]>;
  listStates(): Promise<StateSummary[]>;
  listFeaturedMakers(limit?: number): Promise<Seller[]>;
}
