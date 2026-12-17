// MOCK DATA — fictional sellers and products for layout only.
// Replace with real sellers once onboarded (or switch DATA_SOURCE to "medusa").
import type { Category, Product, Review, Seller } from "@/lib/types";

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
  { id: "s1", handle: "sarah-candle-co", firstName: "Sarah", shopName: "Buckeye Candle Co.", city: "Columbus", state: "Ohio", stateCode: "OH", story: "Hand-pours soy candles in her garage using Ohio-grown soybeans. Started in 2019 with one scent.", verified: true, shipsInDays: 2, since: 2019 },
  { id: "s2", handle: "mike-iron-works", firstName: "Mike", shopName: "Lone Star Iron Works", city: "Austin", state: "Texas", stateCode: "TX", story: "Third-generation blacksmith forging cast iron and hand tools from American steel.", verified: true, shipsInDays: 3, since: 1998 },
  { id: "s3", handle: "dana-denim", firstName: "Dana", shopName: "Carolina Selvedge", city: "Greensboro", state: "North Carolina", stateCode: "NC", story: "Cuts and sews jeans from denim woven 40 miles from her workshop.", verified: true, shipsInDays: 4, since: 2015 },
  { id: "s4", handle: "luis-coffee", firstName: "Luis", shopName: "Cascade Roasters", city: "Portland", state: "Oregon", stateCode: "OR", story: "Small-batch roaster running a 1960s drum roaster he rebuilt himself.", verified: true, shipsInDays: 2, since: 2012 },
  { id: "s5", handle: "amy-goat-soap", firstName: "Amy", shopName: "Green Mountain Goat Soap", city: "Burlington", state: "Vermont", stateCode: "VT", story: "Milks her own 30 goats every morning and turns it into cold-process soap.", verified: true, shipsInDays: 3, since: 2017 },
  { id: "s6", handle: "tom-wood-toys", firstName: "Tom", shopName: "Maple Grove Toys", city: "Ann Arbor", state: "Michigan", stateCode: "MI", story: "Retired shop teacher making heirloom wooden toys from Michigan hardwood.", verified: true, shipsInDays: 5, since: 2020 },
  { id: "s7", handle: "jess-pet-treats", firstName: "Jess", shopName: "Prairie Pup Bakery", city: "Des Moines", state: "Iowa", stateCode: "IA", story: "Bakes single-ingredient dog treats from Iowa farm meats.", verified: true, shipsInDays: 2, since: 2018 },
  { id: "s8", handle: "ray-outdoor", firstName: "Ray", shopName: "Big Sky Outfitters", city: "Bozeman", state: "Montana", stateCode: "MT", story: "Builds waxed-canvas packs and fly-fishing gear for Montana winters.", verified: true, shipsInDays: 4, since: 2010 },
];

export const products: Product[] = [
  { id: "p1", handle: "soy-candle-ohio-orchard", title: "Ohio Orchard Soy Candle, 12 oz", category: "home", priceCents: 2800, currency: "USD", rating: 4.8, reviewCount: 312, sellerId: "s1", verifiedUsMade: true, description: "A clean-burning 12 oz soy candle that smells like a fall orchard: crisp apple, cinnamon and a little maple. Hand-poured in small batches in Columbus.", highlights: ["100% Ohio-grown soy wax, cotton wick", "60+ hour burn time", "Reusable amber glass jar", "Hand-poured in Columbus, Ohio"] },
  { id: "p2", handle: "cast-iron-skillet-10", title: "Pre-Seasoned Cast Iron Skillet, 10\"", category: "home", priceCents: 8900, currency: "USD", rating: 4.9, reviewCount: 1204, sellerId: "s2", verifiedUsMade: true, description: "A 10-inch cast iron skillet poured and machined in Texas, then seasoned with three coats of flaxseed oil so it's ready to cook on day one.", highlights: ["Cast from US-sourced iron", "Smooth machined cooking surface", "Pre-seasoned, oven and campfire safe", "Lifetime warranty from the maker"] },
  { id: "p3", handle: "selvedge-jeans-slim", title: "Raw Selvedge Jeans, Slim Fit", category: "fashion", priceCents: 14500, currency: "USD", rating: 4.7, reviewCount: 488, sellerId: "s3", verifiedUsMade: true, description: "Slim-fit jeans cut from 14 oz raw selvedge denim and sewn on vintage machines in Greensboro.", highlights: ["14 oz raw selvedge denim woven in North Carolina", "Chain-stitched hem, copper rivets", "Unwashed: fades to fit you", "Free hemming on request"] },
  { id: "p4", handle: "cascade-dark-roast", title: "Cascade Dark Roast Whole Bean, 2 lb", category: "food", priceCents: 3200, currency: "USD", rating: 4.6, reviewCount: 905, sellerId: "s4", verifiedUsMade: true, description: "A bold dark roast with notes of dark chocolate and molasses, drum-roasted to order and shipped within 48 hours of roasting.", highlights: ["2 lb whole bean bag with one-way valve", "Roasted to order in Portland, Oregon", "Small-batch drum roast", "Roast date printed on every bag"] },
  { id: "p5", handle: "hand-forged-hammer", title: "Hand-Forged Framing Hammer, 20 oz", category: "tools", priceCents: 6400, currency: "USD", rating: 4.9, reviewCount: 221, sellerId: "s2", verifiedUsMade: true, description: "A 20 oz framing hammer hand-forged from American 1060 steel with a hickory handle. Balanced for all-day framing.", highlights: ["Hand-forged 1060 steel head", "Tennessee hickory handle", "Milled face for grip on nails", "Lifetime warranty from the maker"] },
  { id: "p6", handle: "goat-milk-soap-3pack", title: "Goat Milk Soap Bars, 3-Pack", category: "beauty", priceCents: 1800, currency: "USD", rating: 4.8, reviewCount: 2310, sellerId: "s5", verifiedUsMade: true, description: "Three bars of cold-process soap made with fresh milk from the maker's own goat herd. Gentle enough for sensitive skin.", highlights: ["Fresh goat milk from a Vermont farm", "No synthetic fragrance or dyes", "Cured 6 weeks for a long-lasting bar", "3 bars, about 4.5 oz each"] },
  { id: "p7", handle: "beef-liver-dog-treats", title: "Single-Ingredient Beef Liver Dog Treats", category: "pets", priceCents: 1500, currency: "USD", rating: 4.9, reviewCount: 1678, sellerId: "s7", verifiedUsMade: true, description: "Just one ingredient: Iowa beef liver, sliced and slow-dried. High-value training treats with nothing added.", highlights: ["Single ingredient: beef liver", "Sourced from Iowa family farms", "No preservatives, grains or fillers", "6 oz resealable bag"] },
  { id: "p8", handle: "waxed-canvas-daypack", title: "Waxed Canvas Daypack, 22L", category: "outdoor", priceCents: 16800, currency: "USD", rating: 4.7, reviewCount: 143, sellerId: "s8", verifiedUsMade: true, description: "A 22-liter daypack in waxed canvas and leather, cut and sewn in Bozeman for trails, town and travel.", highlights: ["Waxed cotton canvas, water resistant", "Full-grain leather straps", "Padded 15-inch laptop sleeve", "Sewn in Bozeman, Montana"] },
  { id: "p9", handle: "wooden-train-set", title: "Maple Wooden Train Set, 24 Pieces", category: "toys", priceCents: 7200, currency: "USD", rating: 4.9, reviewCount: 389, sellerId: "s6", verifiedUsMade: true, description: "A 24-piece train set turned from Michigan hard maple and finished with food-safe beeswax. Built to be handed down.", highlights: ["Michigan hard maple", "Food-safe beeswax finish, no paint", "Fits standard wooden train track", "Ages 3 and up"] },
  { id: "p10", handle: "lavender-candle-tin", title: "Lavender Travel Candle Tin, 4 oz", category: "home", priceCents: 1400, currency: "USD", rating: 4.6, reviewCount: 97, sellerId: "s1", verifiedUsMade: true, description: "A 4 oz travel tin of lavender soy candle. Small enough for a desk, nightstand or suitcase.", highlights: ["Ohio-grown soy wax, cotton wick", "25+ hour burn time", "Lidded travel tin", "Hand-poured in Columbus, Ohio"] },
  { id: "p11", handle: "denim-work-jacket", title: "Denim Chore Jacket", category: "fashion", priceCents: 18900, currency: "USD", rating: 4.8, reviewCount: 76, sellerId: "s3", verifiedUsMade: true, description: "A classic chore jacket in 12 oz denim with three patch pockets and corozo buttons. Gets better with every wear.", highlights: ["12 oz denim woven in North Carolina", "Corozo nut buttons", "Triple-stitched seams", "Sewn in Greensboro"] },
  { id: "p12", handle: "beeswax-lip-balm", title: "Beeswax Lip Balm, 4-Pack", category: "beauty", priceCents: 1200, currency: "USD", rating: 4.7, reviewCount: 640, sellerId: "s5", verifiedUsMade: true, description: "Four tubes of lip balm made with beeswax from Vermont hives and the maker's own goat-milk butter.", highlights: ["Vermont beeswax", "No petroleum", "4 tubes: unscented, mint, honey, vanilla", "Made in Burlington, Vermont"] },
];

// Fictional reviews for layout only.
const reviewPool: Omit<Review, "id" | "productId">[] = [
  { author: "Karen", authorState: "Pennsylvania", rating: 5, title: "Exactly what I was looking for", body: "I've been trying to buy American for years and it's always a guessing game. Great quality, and I love knowing who made it.", date: "2026-11-28", verifiedPurchase: true },
  { author: "James", authorState: "Georgia", rating: 5, title: "Better than the big brands", body: "Feels like it will last forever. Shipped fast and the maker included a handwritten note.", date: "2026-11-15", verifiedPurchase: true },
  { author: "Linda", authorState: "Arizona", rating: 4, title: "Great, a little pricey", body: "Costs more than the imported version but you can tell the difference. Worth it.", date: "2026-10-30", verifiedPurchase: true },
  { author: "Marcus", authorState: "Ohio", rating: 5, title: "Bought a second one as a gift", body: "My dad loved it. Supporting a small US business makes it even better.", date: "2026-10-12", verifiedPurchase: false },
];

export const reviews: Review[] = products.flatMap((p, i) =>
  reviewPool.slice(0, 2 + (i % 3)).map((r, j) => ({ ...r, id: `${p.id}-r${j}`, productId: p.id })),
);
