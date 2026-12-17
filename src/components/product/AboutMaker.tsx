import Link from "next/link";
import type { Seller } from "@/lib/types";
import { CheckIcon } from "./VerifiedBadge";
import { MakerLocation } from "./MapPin";

export function AboutMaker({ seller, showShopLink = true }: { seller: Seller; showShopLink?: boolean }) {
  return (
    <section className="overflow-hidden rounded-3xl bg-ink text-white">
      <div className="grid gap-8 p-8 md:grid-cols-[1fr_320px] md:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/60">Meet the maker</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight">{seller.shopName}</h2>
          <p className="mt-2 text-white/75">
            {seller.firstName} · {seller.city}, {seller.state} · making since {seller.since}
          </p>
          <blockquote className="mt-6 border-l-4 border-brick pl-4 text-xl leading-relaxed">{seller.story}</blockquote>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {seller.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">
                <CheckIcon className="h-4 w-4 text-green-400" /> Verified US maker
              </span>
            )}
            {showShopLink && <Link href={`/makers/${seller.handle}`} className="rounded-full bg-white px-5 py-2 text-sm font-bold text-ink hover:bg-cream">
              Visit {seller.firstName}&apos;s shop →
            </Link>}
          </div>
        </div>
        <MakerLocation city={seller.city} state={seller.state} />
      </div>
    </section>
  );
}
