import Link from "next/link";
import type { Seller } from "@/lib/types";
import { CheckIcon } from "@/components/product/VerifiedBadge";

export function Hero({ makers }: { makers: Seller[] }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 select-none text-[16rem] leading-none text-white/5">★</div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-wider text-white">
            <span className="text-brass">★★★</span> Every maker verified
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl">
            Everything Made in <span className="underline decoration-brick decoration-[6px] underline-offset-[10px]">America.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Real products from real American makers. No imports, no fake labels. If it&apos;s not US-made, you get your money back.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/categories" className="rounded-full bg-white px-7 py-3 font-semibold text-ink hover:bg-cream">
              Start Shopping
            </Link>
            <Link href="/sell" className="rounded-full border-2 border-white px-7 py-3 font-semibold text-white hover:bg-white hover:text-ink">
              Sell With Us
            </Link>
          </div>
        </div>

        {/* Maker stack: puts the people first */}
        <ul className="space-y-3" aria-label="Some of our makers">
          {makers.map((m, i) => (
            <li
              key={m.id}
              className={`flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-lg ${i === 1 ? "lg:ml-10" : i === 2 ? "lg:ml-4" : ""}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xl font-extrabold text-white">
                {m.firstName[0]}
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-bold text-ink">{m.shopName}</p>
                <p className="text-sm text-ink/70">
                  {m.firstName} · {m.city}, {m.stateCode} · since {m.since}
                </p>
              </div>
              <CheckIcon className="ml-auto h-5 w-5 shrink-0 text-pine" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
