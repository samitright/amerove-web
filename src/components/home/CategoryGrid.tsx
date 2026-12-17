import Link from "next/link";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import { SectionHeading } from "./SectionHeading";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10">
      <SectionHeading title="Shop by Category" href="/categories" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/c/${c.slug}`}
            className="group flex flex-col items-center rounded-lg border border-gray-200 bg-white p-5 text-center transition hover:border-gray-300 hover:shadow-md"
          >
            <span className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#f3f6fb] text-[#131921] group-hover:bg-[#febd69]/30">
              <CategoryIcon slug={c.slug} className="h-8 w-8" />
            </span>
            <span className="font-semibold text-gray-900">{c.name}</span>
            <span className="mt-1 text-sm text-gray-500">{c.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
