import Link from "next/link";

export function SectionHeading({ title, href, linkText = "See all" }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold tracking-tight text-ink">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-semibold text-ink hover:text-brick">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
