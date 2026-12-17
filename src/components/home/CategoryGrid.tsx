import Link from "next/link";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import { SectionHeading } from "./SectionHeading";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <SectionHeading title="Shop by Category" href="/categories" />
      <div className="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-8">
        {categories.map((c) => (
          <Link key={c.slug} href={`/c/${c.slug}`} className="group flex flex-col items-center text-center">
            <span className="mb-2 flex aspect-square w-full max-w-24 items-center justify-center rounded-full bg-cream text-ink ring-1 ring-sand transition group-hover:bg-brick group-hover:text-white group-hover:ring-brick">
              <CategoryIcon slug={c.slug} className="h-1/2 w-1/2" />
            </span>
            <span className="text-sm font-bold uppercase tracking-wide text-ink">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
