export function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

// PLACEHOLDER map: a styled pin card. Swap for a real map (e.g. a static
// Mapbox image) once we pick a map provider; it needs an API key.
export function MakerLocation({ city, state }: { city: string; state: string }) {
  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg bg-[#e8eef6] ring-1 ring-gray-200">
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:linear-gradient(#c9d6e8_1px,transparent_1px),linear-gradient(90deg,#c9d6e8_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative flex flex-col items-center">
        <MapPinIcon className="h-10 w-10 fill-[#b22234] text-white drop-shadow" />
        <span className="mt-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-gray-900 shadow-sm">
          {city}, {state}
        </span>
      </div>
    </div>
  );
}
