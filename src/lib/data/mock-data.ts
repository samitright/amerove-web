// MOCK DATA — fictional sellers and products for layout only.
// Replace with real sellers once onboarded (or switch DATA_SOURCE to "medusa").
import type { Category, Product, Seller } from "@/lib/types";

export const categories: Category[] = [
  { slug: "home", name: "Home", blurb: "Furniture, kitchen, decor" },
  { slug: "fashion", name: "Fashion", blurb: "Denim, boots, apparel" },
  { slug: "food", name: "Food", blurb: "Pantry, snacks, coffee" },
  { slug: "tools", name: "Tools", blurb: "Hand tools, hardware" },
  { slug: "beauty", name: "Beauty", blurb: "Skincare, soap, grooming" },
  { slug: "pets", name: "Pets", blurb: "Treats, beds, leashes" },
  { slug: "outdoor", name: "Outdoor", blurb: "Camp, fish, garden" },
  { slug: "toys", name: "Toys", blurb: "Wooden toys, games" },
];

export const sellers: Seller[] = [
  { id: "s1", handle: "sarah-candle-co", firstName: "Sarah", shopName: "Buckeye Candle Co.", city: "Columbus", state: "Ohio", stateCode: "OH", story: "Hand-pours soy candles in her garage using Ohio-grown soybeans. Started in 2019 with one scent.", verified: true },
  { id: "s2", handle: "mike-iron-works", firstName: "Mike", shopName: "Lone Star Iron Works", city: "Austin", state: "Texas", stateCode: "TX", story: "Third-generation blacksmith forging cast iron and hand tools from American steel.", verified: true },
  { id: "s3", handle: "dana-denim", firstName: "Dana", shopName: "Carolina Selvedge", city: "Greensboro", state: "North Carolina", stateCode: "NC", story: "Cuts and sews jeans from denim woven 40 miles from her workshop.", verified: true },
  { id: "s4", handle: "luis-coffee", firstName: "Luis", shopName: "Cascade Roasters", city: "Portland", state: "Oregon", stateCode: "OR", story: "Small-batch roaster running a 1960s drum roaster he rebuilt himself.", verified: true },
  { id: "s5", handle: "amy-goat-soap", firstName: "Amy", shopName: "Green Mountain Goat Soap", city: "Burlington", state: "Vermont", stateCode: "VT", story: "Milks her own 30 goats every morning and turns it into cold-process soap.", verified: true },
  { id: "s6", handle: "tom-wood-toys", firstName: "Tom", shopName: "Maple Grove Toys", city: "Ann Arbor", state: "Michigan", stateCode: "MI", story: "Retired shop teacher making heirloom wooden toys from Michigan hardwood.", verified: true },
  { id: "s7", handle: "jess-pet-treats", firstName: "Jess", shopName: "Prairie Pup Bakery", city: "Des Moines", state: "Iowa", stateCode: "IA", story: "Bakes single-ingredient dog treats from Iowa farm meats.", verified: true },
  { id: "s8", handle: "ray-outdoor", firstName: "Ray", shopName: "Big Sky Outfitters", city: "Bozeman", state: "Montana", stateCode: "MT", story: "Builds waxed-canvas packs and fly-fishing gear for Montana winters.", verified: true },
];

export const products: Product[] = [
  { id: "p1", handle: "soy-candle-ohio-orchard", title: "Ohio Orchard Soy Candle, 12 oz", category: "home", priceCents: 2800, currency: "USD", rating: 4.8, reviewCount: 312, sellerId: "s1", verifiedUsMade: true },
  { id: "p2", handle: "cast-iron-skillet-10", title: "Pre-Seasoned Cast Iron Skillet, 10\"", category: "home", priceCents: 8900, currency: "USD", rating: 4.9, reviewCount: 1204, sellerId: "s2", verifiedUsMade: true },
  { id: "p3", handle: "selvedge-jeans-slim", title: "Raw Selvedge Jeans, Slim Fit", category: "fashion", priceCents: 14500, currency: "USD", rating: 4.7, reviewCount: 488, sellerId: "s3", verifiedUsMade: true },
  { id: "p4", handle: "cascade-dark-roast", title: "Cascade Dark Roast Whole Bean, 2 lb", category: "food", priceCents: 3200, currency: "USD", rating: 4.6, reviewCount: 905, sellerId: "s4", verifiedUsMade: true },
  { id: "p5", handle: "hand-forged-hammer", title: "Hand-Forged Framing Hammer, 20 oz", category: "tools", priceCents: 6400, currency: "USD", rating: 4.9, reviewCount: 221, sellerId: "s2", verifiedUsMade: true },
  { id: "p6", handle: "goat-milk-soap-3pack", title: "Goat Milk Soap Bars, 3-Pack", category: "beauty", priceCents: 1800, currency: "USD", rating: 4.8, reviewCount: 2310, sellerId: "s5", verifiedUsMade: true },
  { id: "p7", handle: "beef-liver-dog-treats", title: "Single-Ingredient Beef Liver Dog Treats", category: "pets", priceCents: 1500, currency: "USD", rating: 4.9, reviewCount: 1678, sellerId: "s7", verifiedUsMade: true },
  { id: "p8", handle: "waxed-canvas-daypack", title: "Waxed Canvas Daypack, 22L", category: "outdoor", priceCents: 16800, currency: "USD", rating: 4.7, reviewCount: 143, sellerId: "s8", verifiedUsMade: true },
  { id: "p9", handle: "wooden-train-set", title: "Maple Wooden Train Set, 24 Pieces", category: "toys", priceCents: 7200, currency: "USD", rating: 4.9, reviewCount: 389, sellerId: "s6", verifiedUsMade: true },
  { id: "p10", handle: "lavender-candle-tin", title: "Lavender Travel Candle Tin, 4 oz", category: "home", priceCents: 1400, currency: "USD", rating: 4.6, reviewCount: 97, sellerId: "s1", verifiedUsMade: true },
  { id: "p11", handle: "denim-work-jacket", title: "Denim Chore Jacket", category: "fashion", priceCents: 18900, currency: "USD", rating: 4.8, reviewCount: 76, sellerId: "s3", verifiedUsMade: true },
  { id: "p12", handle: "beeswax-lip-balm", title: "Beeswax Lip Balm, 4-Pack", category: "beauty", priceCents: 1200, currency: "USD", rating: 4.7, reviewCount: 640, sellerId: "s5", verifiedUsMade: true },
];
