import Link from "next/link";
import { CheckIcon } from "@/components/product/VerifiedBadge";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f6fb] to-white">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20">
        <p className="mb-3 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700 ring-1 ring-green-200">
          <CheckIcon className="h-4 w-4" /> Every seller verified. Every product US-made.
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#131921] sm:text-6xl">
          Everything Made in America.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-700">
          Shop thousands of products from real American makers. No imports. No fake labels. If it&apos;s not US-made, you get a full refund.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/categories" className="rounded-full bg-[#ffd814] px-6 py-3 font-semibold text-gray-900 hover:bg-[#f7ca00]">
            Start Shopping
          </Link>
          <Link href="/sell" className="rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50">
            Sell Your US-Made Products
          </Link>
        </div>
      </div>
    </section>
  );
}
