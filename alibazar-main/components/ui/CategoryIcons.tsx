import type { CategorySlug } from "@/lib/types";

export const CategoryIcons: Record<string, JSX.Element> = {
  saffron: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c0 3-2 5-4 6 2 1 4 3 4 6 0-3 2-5 4-6-2-1-4-3-4-6Z" />
      <path d="M12 15v6M9 18c1.5 1 4.5 1 6 0" />
    </svg>
  ),
  dates: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-3 0-6 3-6 8s3 10 6 10 6-5 6-10-3-8-6-8Z" />
      <path d="M12 3c-1 2-1 4 0 6M12 3c1 2 1 4 0 6" />
      <path d="M12 2v2" />
    </svg>
  ),
  honey: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 9h14l-2 11H7L5 9Z" />
      <path d="M8 9V6a4 4 0 0 1 8 0v3" />
      <path d="M8 14h8" />
    </svg>
  ),
  nuts: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-5 0-8 4-8 9 0 5 3 9 8 9s8-4 8-9c0-5-3-9-8-9Z" />
      <path d="M12 3v18M8 8c2 2 6 2 8 0" />
    </svg>
  ),
  "dried-fruits": (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="10" r="4" />
      <circle cx="15" cy="14" r="4" />
      <path d="M9 6c1-2 3-3 5-3" />
    </svg>
  ),
  seafood: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12c3-5 8-6 12-4 2 1 3 2 5 3-1 2-2 3-4 3-4 2-10 1-13-2Z" />
      <path d="M17 8l2-2M17 15l2 2" />
      <circle cx="8" cy="11" r="0.8" fill="currentColor" />
    </svg>
  ),
  "rose-herbal": (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3Z" />
      <path d="M12 5c-3 0-5 1-6 3M12 5c3 0 5 1 6 3M6 8c-1 2 0 4 2 5M18 8c1 2 0 4-2 5" />
      <path d="M12 14v7M9 18c1 1 5 1 6 0" />
    </svg>
  ),
  sweets: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h16v9H4z" />
      <path d="M4 10l2-4h12l2 4" />
      <path d="M12 6v13" />
    </svg>
  ),
  spices: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-2 2-3 4-3 7 0 4 1 8 3 10 2-2 3-6 3-10 0-3-1-5-3-7Z" />
      <path d="M12 3c1 0 2 1 2 2" />
    </svg>
  ),
  carpets: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M7 7l5 5 5-5M7 17l5-5 5 5" />
      <path d="M4 4l-1-1M20 4l1-1M4 20l-1 1M20 20l1 1" />
    </svg>
  ),
  crafts: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" />
      <path d="M13 8l3 3" />
      <circle cx="18" cy="5" r="1.5" />
    </svg>
  ),
  gifts: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9h18v12H3zM3 9l3-4h12l3 4M12 9v12" />
      <path d="M12 9c-2-1-3-2-3-3.5S10 4 11 5c1 1 1 4 1 4ZM12 9c2-1 3-2 3-3.5S14 4 13 5c-1 1-1 4-1 4Z" />
    </svg>
  ),
};

export function CategoryIcon({
  name,
  className = "w-6 h-6",
}: {
  name: CategorySlug | string;
  className?: string;
}) {
  const icon = CategoryIcons[name];
  if (!icon) return null;
  return (
    <span className={`inline-flex items-center justify-center text-current ${className}`} aria-hidden>
      {icon}
    </span>
  );
}
