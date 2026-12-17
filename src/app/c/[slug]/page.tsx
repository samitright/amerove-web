import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getProducts } from "@/lib/data";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/c/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCategories()).find((x) => x.slug === slug);
  return { title: c ? `${c.name}: Made in USA | Amerove` : "Category not found | Amerove" };
}

export default async function CategoryPage({ params }: PageProps<"/c/[slug]">) {
  const { slug } = await params;
  const category = (await getCategories()).find((c) => c.slug === slug);
  if (!category) notFound();
  const products = await getProducts({ category: category.slug });
  return (
    <Page>
      <PageHeader kicker="Category" title={category.name} intro={`${category.blurb}. All made in the USA.`} />
      <ProductGrid products={products} emptyText={`No ${category.name.toLowerCase()} products yet.`} />
    </Page>
  );
}
