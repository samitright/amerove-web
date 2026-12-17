import Link from "next/link";
import type { Seller } from "@/lib/types";
import { VerifiedBadge } from "@/components/product/VerifiedBadge";

export function MakerCard({ maker: m }: { maker: Seller }) {
  return (
    <article className="flex flex-col rounded-2xl border border-sand bg-white p-5">
      <div className="flex items-center gap-3">
        {/* PLACEHOLDER avatar until makers upload a photo */}
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xl font-extrabold text-white">
          {m.firstName[0]}
        </span>
        <div>
          <h3 className="font-semibold text-ink">{m.shopName}</h3>
          <p className="text-sm text-ink/70">
            {m.firstName} · {m.city}, {m.stateCode}
          </p>
        </div>
      </div>
      <p className="mt-3 flex-1 text-sm text-ink/80">{m.story}</p>
      <div className="mt-4 flex items-center justify-between">
        {m.verified && <VerifiedBadge />}
        <Link href={`/makers/${m.handle}`} className="text-sm font-semibold text-ink hover:text-brick">
          Visit shop →
        </Link>
      </div>
    </article>
  );
}
