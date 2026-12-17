import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryBar({ categories }: { categories: Category[] }) {
  return (
    <nav aria-label="Categories" className="border-b border-sand bg-white text-sm font-semibold uppercase tracking-wide">
      <ul className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto whitespace-nowrap px-4 py-3 text-ink">
        <li>
          <Link href="/categories" className="text-brick hover:text-brick-dark">★ All Categories</Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/c/${c.slug}`} className="text-ink hover:text-brick">{c.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
