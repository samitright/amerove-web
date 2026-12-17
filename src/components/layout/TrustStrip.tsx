import { CheckIcon } from "@/components/product/VerifiedBadge";

// Shown on EVERY page (rendered from the root layout).
export function TrustStrip() {
  return (
    <div className="bg-green-700 text-white text-xs sm:text-sm">
      <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="inline-flex items-center gap-1 font-semibold">
          <CheckIcon className="h-4 w-4" /> 100% Made in USA
        </span>
        <span aria-hidden className="opacity-60">|</span>
        <span>
          <strong>Money-Back Guarantee:</strong> If it&apos;s not US-made, full refund
        </span>
      </div>
    </div>
  );
}
