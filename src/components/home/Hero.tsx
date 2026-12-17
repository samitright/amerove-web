import Link from "next/link";
import { Kicker } from "@/components/ui/Kicker";

// Compact hero so products show high on the page (marketplace first).
export function Hero() {
  return (
    <section className="border-b border-sand">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-12">
        <div>
          <Kicker>Verified American makers only</Kicker>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Everything Made in America.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/75">
            Shop direct from verified workshops across the USA. No imports, no fake labels. If it isn&apos;t made in the USA, you get a full refund.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/best-sellers" className="rounded-md bg-ink px-6 py-3 font-semibold text-cream hover:bg-ink-soft">Shop Best Sellers</Link>
            <Link href="/sell" className="rounded-md border border-ink/30 bg-white px-6 py-3 font-semibold text-ink hover:border-ink">Sell Your Goods</Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-sand pt-6 lg:border-0 lg:pt-0">
          {[
            ["100%", "US-made, verified"],
            ["Direct", "From the workshop"],
            ["Full", "Refund if not US-made"],
          ].map(([big, small]) => (
            <div key={small}>
              <dt className="font-display text-2xl font-bold text-ink">{big}</dt>
              <dd className="text-sm text-ink/65">{small}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
