# Amerove storefront (amerove.com) (Step 1: homepage)

Next.js 16 (App Router) + Tailwind CSS 4. Mock data today, Medusa.js later.

## Run it locally
Needs Node.js 20.9+ (22 LTS recommended): https://nodejs.org

```bash
cd amerove-web
npm install
cp .env.example .env.local   # optional, defaults to mock data
npm run dev                  # open http://localhost:3000
```
Production check: `npm run build && npm start`

## File structure
```
src/
  app/
    layout.tsx            # Header + category bar + trust strip + footer on every page
    page.tsx              # Homepage: hero, categories, best sellers, state, makers
    p/[handle]/page.tsx   # Product page: photo, buy box, about the maker, reviews
    not-found.tsx
    globals.css
  components/
    layout/  Header.tsx  CategoryBar.tsx  TrustStrip.tsx  Footer.tsx
    home/    Hero.tsx  CategoryGrid.tsx  BestSellers.tsx  MadeInYourState.tsx  MeetTheMakers.tsx  SectionHeading.tsx
    product/ ProductCard.tsx  ProductImage.tsx  Stars.tsx  VerifiedBadge.tsx
             BuyBox.tsx  AboutMaker.tsx  MapPin.tsx  Reviews.tsx
    icons/   CategoryIcon.tsx
  lib/
    types.ts              # Product, Seller, Category: the shapes the UI uses
    format.ts             # price formatting
    data/
      index.ts            # ONLY place pages get data from (cached with "use cache")
      source.ts           # DataSource interface every backend implements
      mock.ts             # mock backend (default)
      mock-data.ts        # fictional sellers + products
      medusa.ts           # Medusa backend stub (build step 6)
```

## Swapping in Medusa (step 6)
Implement the five functions in `src/lib/data/medusa.ts`, then set `DATA_SOURCE=medusa`.
No page or component needs to change.

## Placeholders
- Product photos and maker avatars are placeholder art until sellers upload real ones.
- All sellers and products in `mock-data.ts` are fictional.
- Links to /search, /c/*, /makers/*, /cart, /sell, /trust are not built yet (later steps).
