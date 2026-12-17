import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryBar({ categories }: { categories: Category[] }) {
  return (
    <nav aria-label="Categories" className="bg-[#232f3e] text-white text-sm">
      <ul className="mx-auto max-w-7xl px-2 flex items-center gap-1 overflow-x-auto whitespace-nowrap">
        <li>
          <Link href="/categories" className="flex items-center gap-1 rounded px-2 py-2 font-bold hover:ring-1 hover:ring-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
            All Categories
          </Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/c/${c.slug}`} className="block rounded px-2 py-2 hover:ring-1 hover:ring-white">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
