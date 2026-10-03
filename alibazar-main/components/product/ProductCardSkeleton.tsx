export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white border border-brand-gold/15 overflow-hidden">
      <div className="aspect-square bg-brand-creamDark animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 bg-brand-creamDark rounded animate-pulse" />
        <div className="h-4 w-full bg-brand-creamDark rounded animate-pulse" />
        <div className="h-4 w-2/3 bg-brand-creamDark rounded animate-pulse" />
        <div className="h-6 w-24 bg-brand-creamDark rounded animate-pulse" />
      </div>
    </div>
  );
}