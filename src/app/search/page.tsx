import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/data";
import { FilterableGrid } from "@/components/product/FilterableGrid";
import { Page } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Search | Amerove" };

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").trim().slice(0, 100);
  const products = await getProducts({ q });
  return (
    <>
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
        {q ? <>Results for “{q}”</> : "All products"}
      </h1>
      <p className="mb-8 mt-1 text-ink/70">
        {products.length} {products.length === 1 ? "product" : "products"}, all made in the USA
      </p>
      <FilterableGrid products={products} emptyText={q ? `Nothing matches “${q}” yet.` : "No products yet."} />
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Page>
      <Suspense fallback={<p className="text-ink/60">Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </Page>
  );
}
