import Link from "next/link";

export function SectionHeading({ title, href, linkText = "See all" }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase tracking-tight text-ink"><span aria-hidden className="text-brick text-2xl">★</span>{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-bold uppercase tracking-wide text-brick hover:text-brick-dark">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
