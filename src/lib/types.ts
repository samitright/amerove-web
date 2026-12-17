// Shared shapes for the storefront. The mock data and the future Medusa
// adapter both return these, so UI components never touch Medusa types directly.

export type CategorySlug =
  | "home"
  | "fashion"
  | "food"
  | "tools"
  | "beauty"
  | "pets"
  | "outdoor"
  | "toys";

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
}

export interface Seller {
  id: string;
  handle: string; // URL slug, e.g. "sarah-ohio-candles"
  firstName: string; // shown on cards: "By Sarah — Ohio"
  shopName: string;
  city: string;
  state: string; // full name, e.g. "Ohio"
  stateCode: string; // "OH"
  story: string;
  verified: boolean; // passed Amerove verification
  shipsInDays: number; // seller's own shipping promise until we add a 3PL
  since: number; // year the maker started
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  category: CategorySlug;
  priceCents: number;
  currency: "USD";
  rating: number; // 0-5
  reviewCount: number;
  sellerId: string;
  imageUrl?: string; // real photo once sellers upload; placeholder art if missing
  verifiedUsMade: boolean;
  description: string;
  highlights: string[]; // "About this item" bullets
}

export interface ProductWithSeller extends Product {
  seller: Seller;
}

export interface StateSummary {
  state: string;
  stateCode: string;
  makerCount: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  authorState: string;
  rating: number; // 1-5
  title: string;
  body: string;
  date: string; // ISO date
  verifiedPurchase: boolean;
}
