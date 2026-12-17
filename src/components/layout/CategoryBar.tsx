import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryBar({ categories }: { categories: Category[] }) {
  return (
    <nav aria-label="Departments" className="border-b border-sand bg-cream text-sm">
      <ul className="mx-auto flex max-w-7xl items-center gap-7 overflow-x-auto whitespace-nowrap px-4 py-2.5 text-ink">
        <li><Link href="/categories" className="font-semibold hover:text-brick">All Goods</Link></li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/c/${c.slug}`} className="text-ink/80 hover:text-brick">{c.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
