import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { BestSellers } from "@/components/home/BestSellers";
import { MadeInYourState } from "@/components/home/MadeInYourState";
import { MeetTheMakers } from "@/components/home/MeetTheMakers";
import { PromiseSection } from "@/components/home/Promise";
import { SellBand } from "@/components/home/SellBand";
import { getBestSellers, getCategories, getFeaturedMakers, getProducts, getProductsByState, getStates } from "@/lib/data";

// GUESS: no visitor location yet, so we feature Ohio. Later: read the
// visitor's state from Vercel's geo headers and pass it in here.
const DEFAULT_STATE = "OH";

export default async function HomePage() {
  const [categories, bestSellers, states, makers, stateProducts, all] = await Promise.all([
    getCategories(),
    getBestSellers(8),
    getStates(),
    getFeaturedMakers(3),
    getProductsByState(DEFAULT_STATE, 4),
    getProducts(),
  ]);
  const counts: Record<string, number> = {};
  for (const p of all) counts[p.category] = (counts[p.category] ?? 0) + 1;
  const featuredState = states.find((s) => s.stateCode === DEFAULT_STATE) ?? states[0];

  return (
    <>
      <Hero />
      <BestSellers products={bestSellers} />
      <CategoryGrid categories={categories} counts={counts} />
      {featuredState && <MadeInYourState states={states} featuredState={featuredState} products={stateProducts} />}
      <PromiseSection />
      <MeetTheMakers makers={makers} />
      <SellBand />
    </>
  );
}
