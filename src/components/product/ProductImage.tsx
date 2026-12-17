import type { CategorySlug } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";

// PLACEHOLDER art until sellers upload real photos.
// When imageUrl exists we show it; otherwise a soft tile with the category icon.
const tint: Record<CategorySlug, string> = {
  home: "bg-cream text-ink",
  fashion: "bg-cream text-brick",
  food: "bg-cream text-ink",
  tools: "bg-cream text-brick",
  beauty: "bg-cream text-ink",
  pets: "bg-cream text-brick",
  outdoor: "bg-cream text-ink",
  toys: "bg-cream text-brick",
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
      <CategoryIcon slug={category} className="h-2/5 w-2/5" />
    </div>
  );
}
