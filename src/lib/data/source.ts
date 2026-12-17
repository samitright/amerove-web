// The contract every data backend must implement (mock today, Medusa later).
import type { Category, CategorySlug, ProductWithSeller, Review, Seller, StateSummary } from "@/lib/types";

export interface ProductFilter {
  category?: CategorySlug;
  stateCode?: string;
  sellerId?: string;
  q?: string; // simple text search until Meilisearch (step 5)
}

export interface DataSource {
  listCategories(): Promise<Category[]>;
  listBestSellers(limit?: number): Promise<ProductWithSeller[]>;
  listProductsByState(stateCode: string, limit?: number): Promise<ProductWithSeller[]>;
  listStates(): Promise<StateSummary[]>;
  listFeaturedMakers(limit?: number): Promise<Seller[]>;
  listProductHandles(): Promise<string[]>;
  getProduct(handle: string): Promise<ProductWithSeller | null>;
  listProductsBySeller(sellerId: string, excludeId?: string, limit?: number): Promise<ProductWithSeller[]>;
  listReviews(productId: string): Promise<Review[]>;
  listProducts(filter?: ProductFilter): Promise<ProductWithSeller[]>;
  listSellers(): Promise<Seller[]>;
  getSeller(handle: string): Promise<Seller | null>;
}
