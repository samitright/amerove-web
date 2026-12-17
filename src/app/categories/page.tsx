import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/data";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "All Categories | Amerove" };

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return (
    <Page>
      <PageHeader title="All Categories" intro="Every product in every category is made in the USA by a verified American maker." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const n = products.filter((p) => p.category === c.slug).length;
          return (
            <Link key={c.slug} href={`/c/${c.slug}`} className="group flex items-center gap-4 rounded-2xl border border-sand p-5 hover:border-ink">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream text-ink group-hover:bg-ink group-hover:text-white">
                <CategoryIcon slug={c.slug} className="h-7 w-7" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{c.name}</span>
                <span className="block text-sm text-ink/70">{c.blurb}</span>
                <span className="block text-xs text-ink/50">{n} {n === 1 ? "product" : "products"}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
