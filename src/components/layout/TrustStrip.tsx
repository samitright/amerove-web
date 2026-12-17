import { CheckIcon } from "@/components/product/VerifiedBadge";

// Shown on EVERY page (rendered from the root layout).
export function TrustStrip() {
  return (
    <div className="bg-cream text-ink text-xs sm:text-sm border-b border-sand">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <CheckIcon className="h-4 w-4 text-pine" /> 100% Made in USA
        </span>
        <span aria-hidden className="text-ink/30">|</span>
        <span>
          <strong className="font-semibold">Money-Back Guarantee:</strong> If it&apos;s not US-made, full refund
        </span>
      </div>
    </div>
  );
}
