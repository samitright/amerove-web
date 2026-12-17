import Link from "next/link";
import type { Seller } from "@/lib/types";
import { VerifiedBadge } from "./VerifiedBadge";
import { MakerLocation } from "./MapPin";

export function AboutMaker({ seller }: { seller: Seller }) {
  return (
    <section className="grid gap-6 rounded-lg border border-sand p-6 md:grid-cols-[1fr_320px]">
      <div>
        <h2 className="font-display text-2xl font-black uppercase text-ink">About This Maker</h2>
        <div className="mt-4 flex items-center gap-3">
          {/* PLACEHOLDER avatar until makers upload a photo */}
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-xl font-bold text-brass">
            {seller.firstName[0]}
          </span>
          <div>
            <h3 className="font-semibold text-gray-900">{seller.shopName}</h3>
            <p className="text-sm text-gray-600">
              {seller.firstName} · {seller.city}, {seller.state} · Making since {seller.since}
            </p>
          </div>
        </div>
        <p className="mt-4 text-gray-800">{seller.story}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          {seller.verified && <VerifiedBadge size="md" />}
          <Link href={`/makers/${seller.handle}`} className="text-sm font-medium text-ink underline decoration-sand underline-offset-4 hover:text-brick hover:underline">
            Visit {seller.firstName}&apos;s shop →
          </Link>
        </div>
      </div>
      <MakerLocation city={seller.city} state={seller.state} />
    </section>
  );
}
