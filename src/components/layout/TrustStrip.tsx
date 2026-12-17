import Link from "next/link";

// Shown on EVERY page (rendered from the root layout).
export function TrustStrip() {
  return (
    <div className="bg-ink text-cream">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center font-mono text-[11px] font-medium tracking-wide sm:text-xs">
        <span>100% Made in USA</span>
        <span aria-hidden className="text-brick">•</span>
        <span>
          Money-Back Guarantee:{" "}
          <Link href="/guarantee" className="underline underline-offset-4 hover:text-white">
            If it&apos;s not US-made, full refund
          </Link>
        </span>
      </p>
    </div>
  );
}
