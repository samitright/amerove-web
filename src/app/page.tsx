import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { BestSellers } from "@/components/home/BestSellers";
import { MadeInYourState } from "@/components/home/MadeInYourState";
import { MeetTheMakers } from "@/components/home/MeetTheMakers";
import { getBestSellers, getCategories, getFeaturedMakers, getProductsByState, getStates } from "@/lib/data";

// GUESS: no visitor location yet, so we feature Ohio. Later: read the
// visitor's state from Vercel's geo headers and pass it in here.
const DEFAULT_STATE = "OH";

export default async function HomePage() {
  const [categories, bestSellers, states, makers, stateProducts] = await Promise.all([
    getCategories(),
    getBestSellers(8),
    getStates(),
    getFeaturedMakers(3),
    getProductsByState(DEFAULT_STATE, 4),
  ]);
  const featuredState = states.find((s) => s.stateCode === DEFAULT_STATE) ?? states[0];

  return (
    <>
      <Hero makers={makers} />
      <CategoryGrid categories={categories} />
      <BestSellers products={bestSellers} />
      {featuredState && <MadeInYourState states={states} featuredState={featuredState} products={stateProducts} />}
      <MeetTheMakers makers={makers} />
    </>
  );
}
