import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProducts, getSeller, getSellers } from "@/lib/data";
import { AboutMaker } from "@/components/product/AboutMaker";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Page } from "@/components/ui/PageHeader";

export async function generateStaticParams() {
  return (await getSellers()).map((s) => ({ handle: s.handle }));
}

export async function generateMetadata({ params }: PageProps<"/makers/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const s = await getSeller(handle);
  return { title: s ? `${s.shopName}, ${s.city}, ${s.state} | Amerove` : "Maker not found | Amerove" };
}

export default async function MakerPage({ params }: PageProps<"/makers/[handle]">) {
  const { handle } = await params;
  const seller = await getSeller(handle);
  if (!seller) notFound();
  const products = await getProducts({ sellerId: seller.id });
  return (
    <Page>
      <AboutMaker seller={seller} showShopLink={false} />
      <section className="mt-12">
        <SectionHeading title={`Shop ${seller.shopName}`} />
        <ProductGrid products={products} emptyText={`${seller.firstName} hasn't listed products yet.`} />
      </section>
    </Page>
  );
}
