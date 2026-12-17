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
}

export interface ProductWithSeller extends Product {
  seller: Seller;
}

export interface StateSummary {
  state: string;
  stateCode: string;
  makerCount: number;
}
