import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProduct, getProductHandles, getProductsBySeller, getReviews } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "@/components/product/ProductImage";
import { Stars } from "@/components/product/Stars";
import { VerifiedBadge } from "@/components/product/VerifiedBadge";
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
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-600">
        <Link href="/" className="hover:underline">Amerove</Link>
        {category && (
          <>
            <span className="mx-2">›</span>
            <Link href={`/c/${category.slug}`} className="hover:underline">{category.name}</Link>
          </>
        )}
        <span className="mx-2">›</span>
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr_300px]">
        {/* Big photo */}
        <div className="overflow-hidden rounded-lg border border-sand">
          <ProductImage category={product.category} imageUrl={product.imageUrl} alt={product.title} />
        </div>

        {/* Details */}
        <div>
          <h1 className="font-display text-3xl font-black leading-tight text-ink sm:text-4xl">{product.title}</h1>
          <p className="mt-2 text-sm">
            By{" "}
            <Link href={`/makers/${product.seller.handle}`} className="text-ink underline decoration-sand underline-offset-4 hover:text-brick hover:underline">
              {product.seller.firstName} — {product.seller.shopName}
            </Link>
            <span className="text-gray-600"> · {product.seller.city}, {product.seller.state}</span>
          </p>
          <a href="#reviews" className="mt-2 inline-flex items-center gap-2 hover:underline">
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
            <Stars rating={product.rating} count={product.reviewCount} />
          </a>
          <div className="mt-2">
            <VerifiedBadge size="md" />
          </div>
          <hr className="my-4 border-sand" />
          <div className="text-3xl font-semibold text-gray-900">{formatPrice(product.priceCents)}</div>
          <p className="mt-4 text-gray-800">{product.description}</p>
          <h2 className="mt-6 font-bold text-gray-900">About this item</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-800">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <BuyBox product={product} />
      </div>

      <div className="mt-12">
        <AboutMaker seller={product.seller} />
      </div>

      {moreFromMaker.length > 0 && (
        <section className="mt-12">
          <SectionHeading title={`More from ${product.seller.shopName}`} href={`/makers/${product.seller.handle}`} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {moreFromMaker.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 border-t border-sand pt-10">
        <Reviews reviews={reviews} rating={product.rating} reviewCount={product.reviewCount} />
      </div>
    </div>
  );
}
