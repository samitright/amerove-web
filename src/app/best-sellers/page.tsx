import type { Metadata } from "next";
import { getBestSellers } from "@/lib/data";
import { FilterableGrid } from "@/components/product/FilterableGrid";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Best Sellers | Amerove" };

export default async function BestSellersPage() {
  const products = await getBestSellers(24);
  return (
    <Page>
      <PageHeader title="Best Sellers" intro="What American shoppers love most right now." />
      <FilterableGrid products={products} />
    </Page>
  );
}
