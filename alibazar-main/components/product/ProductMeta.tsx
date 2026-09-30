import type { Locale, Product } from "@/lib/types";

export function ProductMeta({ p, locale, t }:
  { p: Product; locale: Locale; t: (k: string) => string }) {
  // Nothing to show if the product has no batch test info
  if (!p.batchTested) return null;

  return (
    <div className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-brand-gold/15">
        <span className="w-2 h-2 rounded-full bg-brand-green" />
        <h3 className="display text-lg text-brand-green">{t("product.details")}</h3>
      </div>

      <dl className="space-y-3 text-sm">
        <div className="flex gap-4">
          <dt className="text-ink-500 shrink-0 w-28">{t("product.batch")}</dt>
          <dd className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-brand-green font-medium">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t("product.batchVerified")}
            </span>
            {p.batchCode && (
              <span className="text-xs text-ink-500 font-mono">#{p.batchCode}</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}