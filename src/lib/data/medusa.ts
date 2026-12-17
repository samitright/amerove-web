// Medusa adapter — NOT WIRED UP YET (build step 6).
// When the Medusa backend is running, implement these with the Medusa JS SDK:
//   npm install @medusajs/js-sdk
//   const sdk = new Medusa({ baseUrl: process.env.MEDUSA_BACKEND_URL!, publishableKey: process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY })
// Seller data (name, state, story, verified) will live in a custom
// Medusa "seller" module and be mapped into our Seller type here.
import type { DataSource } from "./source";

const notYet = (): never => {
  throw new Error("Medusa data source is not implemented yet. Set DATA_SOURCE=mock.");
};

export const medusaSource: DataSource = {
  listCategories: async () => notYet(),
  listBestSellers: async () => notYet(),
  listProductsByState: async () => notYet(),
  listStates: async () => notYet(),
  listFeaturedMakers: async () => notYet(),
  listProductHandles: async () => notYet(),
  getProduct: async () => notYet(),
  listProductsBySeller: async () => notYet(),
  listReviews: async () => notYet(),
  listProducts: async () => notYet(),
  listSellers: async () => notYet(),
  getSeller: async () => notYet(),
};
