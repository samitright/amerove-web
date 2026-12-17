import Link from "next/link";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import { SectionHeading } from "./SectionHeading";

export function CategoryGrid({ categories, counts }: { categories: Category[]; counts: Record<string, number> }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12">
      <SectionHeading title="Shop by Department" intro="Eight departments. Every maker verified before listing." href="/categories" linkText="All departments" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categories.map((c) => (
          <Link key={c.slug} href={`/c/${c.slug}`} className="group flex items-center gap-3 rounded-lg border border-sand bg-white p-4 transition hover:border-ink">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-paper text-ink ring-1 ring-sand group-hover:bg-ink group-hover:text-cream">
              <CategoryIcon slug={c.slug} className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink">{c.name}</span>
              <span className="block truncate text-xs text-ink/60">{c.blurb}</span>
            </span>
            <span className="font-mono text-xs text-ink/50">{counts[c.slug] ?? 0}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
