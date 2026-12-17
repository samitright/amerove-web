import Link from "next/link";
import type { Seller } from "@/lib/types";

export function MakerChip({ seller, size = "sm" }: { seller: Seller; size?: "sm" | "md" }) {
  const md = size === "md";
  return (
    <Link href={`/makers/${seller.handle}`} className="group inline-flex items-center gap-2">
      {/* PLACEHOLDER avatar until makers upload a photo */}
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-ink font-display font-black text-white ${md ? "h-11 w-11 text-lg" : "h-6 w-6 text-[11px]"}`}>
        {seller.firstName[0]}
      </span>
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-semibold text-ink group-hover:text-brick ${md ? "text-base" : "text-xs"}`}>
          {md ? seller.shopName : `${seller.firstName} · ${seller.state}`}
        </span>
        {md && <span className="block text-sm text-ink/70">Made by {seller.firstName} in {seller.city}, {seller.state}</span>}
      </span>
    </Link>
  );
}
