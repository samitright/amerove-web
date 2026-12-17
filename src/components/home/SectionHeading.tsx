import Link from "next/link";
import { Kicker } from "@/components/ui/Kicker";

export function SectionHeading({
  title,
  href,
  linkText = "See all",
  intro,
  kicker,
}: {
  title: string;
  href?: string;
  linkText?: string;
  intro?: string;
  kicker?: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <div className="mb-2"><Kicker>{kicker}</Kicker></div>}
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink">{title}</h2>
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
