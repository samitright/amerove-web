import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/data";
import { US_STATES } from "@/lib/us-states";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export async function generateStaticParams() {
  return US_STATES.map((s) => ({ code: s.code.toLowerCase() }));
}

function findState(code: string) {
  return US_STATES.find((s) => s.code === code.toUpperCase());
}

export async function generateMetadata({ params }: PageProps<"/states/[code]">): Promise<Metadata> {
  const s = findState((await params).code);
  return { title: s ? `Made in ${s.name} | Amerove` : "State not found | Amerove" };
}

export default async function StatePage({ params }: PageProps<"/states/[code]">) {
  const state = findState((await params).code);
  if (!state) notFound();
  const products = await getProducts({ stateCode: state.code });
  return (
    <Page>
      <PageHeader kicker="Shop by state" title={`Made in ${state.name}`} />
      <ProductGrid products={products} emptyText={`No makers from ${state.name} yet.`} />
    </Page>
  );
}
