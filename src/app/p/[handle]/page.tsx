import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProduct, getProductHandles, getProductsBySeller, getReviews } from "@/lib/data";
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
  };
}

export default async function ProductPage({ params }: PageProps<"/p/[handle]">) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();

  const [reviews, moreFromMaker, categories] = await Promise.all([
    getReviews(product.id),
    getProductsBySeller(product.sellerId, product.id, 4),
    getCategories(),
  ]);
  const category = categories.find((c) => c.slug === product.category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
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
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-sand lg:sticky lg:top-6 lg:self-start">
          <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
          {product.verifiedUsMade && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-pine shadow">
              <CheckIcon className="h-4 w-4" /> Verified US Made
            </span>
          )}
        </div>

        <div>
          <MakerChip seller={product.seller} size="md" />
          <h1 className="mt-5 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {product.title}
          </h1>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-display text-3xl font-black text-ink">{formatPrice(product.priceCents)}</span>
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
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {moreFromMaker.map((p) => (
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
