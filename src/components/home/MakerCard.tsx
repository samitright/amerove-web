import Link from "next/link";
import type { Seller } from "@/lib/types";
import { CheckIcon } from "@/components/product/VerifiedBadge";

export function MakerCard({ maker: m }: { maker: Seller }) {
  return (
    <article className="flex flex-col rounded-lg border border-sand bg-white p-5">
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-ink font-display text-lg font-bold text-ink">{m.stateCode}</span>
        <span className="font-mono text-[11px] font-semibold tracking-widest text-ink/50">EST. {m.since}</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-bold text-ink">{m.shopName}</h3>
      <p className="text-sm text-ink/65">{m.city}, {m.stateCode} · Founded by {m.firstName}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">{m.story}</p>
      <div className="mt-5 flex items-center justify-between border-t border-sand pt-4">
        {m.verified && (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-pine">
            <CheckIcon className="h-3.5 w-3.5" /> Verified
          </span>
        )}
        <Link href={`/makers/${m.handle}`} className="text-sm font-semibold text-ink hover:text-brick">Visit workshop →</Link>
      </div>
    </article>
  );
}
