export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function VerifiedBadge({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold text-green-700 ${size === "md" ? "text-sm" : "text-xs"}`}
    >
      <CheckIcon className={size === "md" ? "h-5 w-5" : "h-4 w-4"} />
      Verified US Made
    </span>
  );
}
