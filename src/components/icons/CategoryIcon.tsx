import type { CategorySlug } from "@/lib/types";

// Simple line icons per category (used on tiles and as placeholder product art).
const paths: Record<CategorySlug, React.ReactNode> = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  fashion: <path d="M8 3l4 2 4-2 5 4-3 3-2-1v12H8V9l-2 1-3-3z" />,
  food: (
    <>
      <rect x="6" y="7" width="12" height="14" rx="2" />
      <path d="M7 3h10v4H7zM9 12h6" />
    </>
  ),
  tools: <path d="M14.5 3.5a4 4 0 0 0-4.9 5.1L3 15.2 5.8 18l6.6-6.6a4 4 0 0 0 5.1-4.9l-2.4 2.4-2.1-.7-.7-2.1z" />,
  beauty: (
    <>
      <rect x="8" y="9" width="8" height="12" rx="2" />
      <path d="M10 9V5h4v4M11 3h2" />
    </>
  ),
  pets: (
    <>
      <circle cx="7" cy="9" r="1.8" />
      <circle cx="11" cy="6" r="1.8" />
      <circle cx="15" cy="6" r="1.8" />
      <circle cx="18" cy="10" r="1.8" />
      <path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 3-4 2-2 1-4 0-4-2z" />
    </>
  ),
  outdoor: <path d="M2 20l7-12 4 6 3-4 6 10z" />,
  toys: (
    <>
      <rect x="4" y="12" width="7" height="7" rx="1" />
      <rect x="13" y="12" width="7" height="7" rx="1" />
      <rect x="8.5" y="4" width="7" height="7" rx="1" />
    </>
  ),
};

export function CategoryIcon({ slug, className }: { slug: CategorySlug; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[slug]}
    </svg>
  );
}
