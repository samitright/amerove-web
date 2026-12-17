import Link from "next/link";
import type { ProductWithSeller, StateSummary } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "./SectionHeading";

export function MadeInYourState({
  states,
  featuredState,
  products,
}: {
  states: StateSummary[];
  featuredState: StateSummary;
  products: ProductWithSeller[];
}) {
  return (
    <section className="mt-14 border-y border-sand bg-white py-12">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading kicker="Origin explorer" title="Made in Your State" intro="Pick a state to see what's made there." href="/states" linkText="All 50 states" />
        <div className="mb-6 flex flex-wrap gap-2">
          {states.map((s) => {
            const active = s.stateCode === featuredState.stateCode;
            return (
              <Link
                key={s.stateCode}
                href={`/states/${s.stateCode.toLowerCase()}`}
                aria-current={active ? "true" : undefined}
                className={`rounded-md border px-3 py-1.5 text-sm ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-sand bg-cream text-ink hover:border-ink"
                }`}
              >
                {s.state} <span className={active ? "text-gray-300" : "text-gray-500"}>· {s.makerCount}</span>
              </Link>
            );
          })}
        </div>
        <p className="mb-4 text-gray-700">
          Made in <strong>{featuredState.state}</strong>
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
