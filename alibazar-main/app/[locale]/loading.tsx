export default function Loading() {
  return (
    <div className="py-16 px-4 max-w-6xl mx-auto animate-pulse space-y-8">
      <div className="h-8 w-48 bg-brand-creamDark rounded-lg" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl bg-white border border-brand-gold/10 overflow-hidden">
            <div className="aspect-square bg-brand-creamDark" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-brand-creamDark rounded w-3/4" />
              <div className="h-4 bg-brand-creamDark rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
