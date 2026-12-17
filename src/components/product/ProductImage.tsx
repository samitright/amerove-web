import type { CategorySlug } from "@/lib/types";
import { CategoryIcon } from "@/components/icons/CategoryIcon";

// PLACEHOLDER art until sellers upload real photos.
// When imageUrl exists we show it; otherwise the category icon on a paper tile.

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
    return <img src={imageUrl} alt={alt} loading="lazy" className="aspect-square w-full bg-paper object-cover" />;
  }
  return (
    <div className={`aspect-square w-full flex items-center justify-center bg-paper text-ink/70`} role="img" aria-label={alt}>
      <CategoryIcon slug={category} className="h-1/3 w-1/3" />
    </div>
  );
}
