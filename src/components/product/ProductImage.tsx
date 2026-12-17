import type { CategorySlug } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";

// PLACEHOLDER art until sellers upload real photos.
// When imageUrl exists we show it; otherwise a soft tile with the category icon.
const tint: Record<CategorySlug, string> = {
  home: "bg-amber-50 text-amber-700",
  fashion: "bg-indigo-50 text-indigo-700",
  food: "bg-orange-50 text-orange-700",
  tools: "bg-slate-100 text-slate-700",
  beauty: "bg-pink-50 text-pink-700",
  pets: "bg-lime-50 text-lime-700",
  outdoor: "bg-emerald-50 text-emerald-700",
  toys: "bg-sky-50 text-sky-700",
};

export function ProductImage({
  category,
  imageUrl,
  alt,
}: {
  category: CategorySlug;
  imageUrl?: string;
  alt: string;
}) {
  if (imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element -- swap to next/image once image host is known
    return <img src={imageUrl} alt={alt} className="aspect-square w-full object-contain" />;
  }
  return (
    <div className={`aspect-square w-full flex items-center justify-center ${tint[category]}`} role="img" aria-label={alt}>
      <CategoryIcon slug={category} className="h-1/2 w-1/2 opacity-80" />
    </div>
  );
}
