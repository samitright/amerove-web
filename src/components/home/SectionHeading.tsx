import Link from "next/link";

export function SectionHeading({
  title,
  href,
  linkText = "See all",
  intro,
}: {
  title: string;
  href?: string;
  linkText?: string;
  intro?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-ink">{title}</h2>
        {intro && <p className="mt-1.5 text-ink/70">{intro}</p>}
      </div>
      {href && (
        <Link href={href} className="text-sm font-semibold text-ink underline decoration-sand underline-offset-4 hover:decoration-ink">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
