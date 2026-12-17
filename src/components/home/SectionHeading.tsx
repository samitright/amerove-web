import Link from "next/link";

export function SectionHeading({ title, href, linkText = "See all" }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-medium text-[#007185] hover:text-[#c7511f] hover:underline">
          {linkText}
        </Link>
      )}
    </div>
  );
}
