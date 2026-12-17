import type { Metadata } from "next";
import { getBestSellers } from "@/lib/data";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Best Sellers | Amerove" };

export default async function BestSellersPage() {
  const products = await getBestSellers(24);
  return (
    <Page>
      <PageHeader title="Best Sellers" intro="What American shoppers love most right now." />
      <ProductGrid products={products} />
    </Page>
  );
}
