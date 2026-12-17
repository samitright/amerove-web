import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBestSellers, getCategories, getProduct, getProductHandles, getProducts, getProductsBySeller, getReviews } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "@/components/product/ProductImage";
import { Rating } from "@/components/product/Stars";
import { CheckIcon } from "@/components/product/VerifiedBadge";
import { MakerChip } from "@/components/product/MakerChip";
import { BuyBox } from "@/components/product/BuyBox";
import { AboutMaker } from "@/components/product/AboutMaker";
import { Reviews } from "@/components/product/Reviews";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/home/SectionHeading";

// Prerender every product page at build time. New products added later
// are rendered on their first visit, then cached.
export async function generateStaticParams() {
  const handles = await getProductHandles();
  return handles.map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: PageProps<"/p/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Product not found | Amerove" };
  return {
    title: `${product.title} | Made in ${product.seller.state} | Amerove`,
    description: product.description,
    openGraph: {
      title: `${product.title}, made in ${product.seller.state}`,
      description: product.description,
      images: product.imageUrl ? [product.imageUrl] : undefined,
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/p/[handle]">) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();

  const [reviews, moreFromMaker, categories, sameCategory, popular] = await Promise.all([
    getReviews(product.id),
    getProductsBySeller(product.sellerId, product.id, 4),
    getCategories(),
    getProducts({ category: product.category }),
    getBestSellers(12),
  ]);
  // "You may also like": same department first, then popular items, never this maker's (shown above)
  const seen = new Set([product.id, ...moreFromMaker.map((p) => p.id)]);
  const alsoLike = [...sameCategory, ...popular].filter((p) => !seen.has(p.id) && seen.add(p.id)).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.imageUrl ? [product.imageUrl] : undefined,
    brand: { "@type": "Brand", name: product.seller.shopName },
    countryOfOrigin: "US",
    offers: {
      "@type": "Offer",
      price: (product.priceCents / 100).toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };
  const category = categories.find((c) => c.slug === product.category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
        <Link href="/" className="hover:text-brick">Amerove</Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/c/${category.slug}`} className="hover:text-brick">{category.name}</Link>
          </>
        )}
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-lg ring-1 ring-sand lg:sticky lg:top-6 lg:self-start">
          <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
          {product.verifiedUsMade && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-md bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-pine shadow">
              <CheckIcon className="h-4 w-4" /> Verified US Made
            </span>
          )}
        </div>

        <div>
          <MakerChip seller={product.seller} size="md" />
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {product.title}
          </h1>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-display text-3xl font-bold text-ink">{formatPrice(product.priceCents)}</span>
            <a href="#reviews" className="hover:underline">
              <Rating rating={product.rating} count={product.reviewCount} />
            </a>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-ink/80">{product.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {product.highlights.map((h) => (
              <li key={h} className="rounded-full border border-sand px-3 py-1 text-sm text-ink">{h}</li>
            ))}
          </ul>
          <div className="mt-8">
            <BuyBox product={product} />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <AboutMaker seller={product.seller} />
      </div>

      {moreFromMaker.length > 0 && (
        <section className="mt-16">
          <SectionHeading title={`More from ${product.seller.firstName}`} href={`/makers/${product.seller.handle}`} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {moreFromMaker.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {alsoLike.length > 0 && (
        <section className="mt-16">
          <SectionHeading title="You may also like" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {alsoLike.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-16">
        <Reviews reviews={reviews} rating={product.rating} reviewCount={product.reviewCount} />
      </div>
    </div>
  );
}
