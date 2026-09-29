"use client";
import { categories } from "@/data/categories";
import { facetOrigins, facetSizes, priceBounds, FilterState } from "@/lib/products";
import { formatToman } from "@/lib/format";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale, CategorySlug } from "@/lib/types";

const bounds = priceBounds();
const origins = facetOrigins();
const sizes = facetSizes();

export function ShopFilters({ filters, onChange, locale }:
  { filters: FilterState; onChange: (f: FilterState) => void; locale: Locale }) {
  const t = useT();
  const upd = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  const toggleCategory = (slug: CategorySlug) => {
    const next = filters.categories.includes(slug)
      ? filters.categories.filter(s => s !== slug)
      : [...filters.categories, slug];
    upd({ categories: next });
  };
  const toggleOrigin = (o: string) => {
    const next = filters.origins.includes(o) ? filters.origins.filter(x => x !== o) : [...filters.origins, o];
    upd({ origins: next });
  };
  const toggleSize = (s: string) => {
    const next = filters.sizes.includes(s) ? filters.sizes.filter(x => x !== s) : [...filters.sizes, s];
    upd({ sizes: next });
  };

  return (
    <aside className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="display text-lg text-brand-green">{t("shop.filters")}</h3>
        <button onClick={() => onChange({ categories: [], origins: [], sizes: [], inStockOnly: false, onSale: false })}
          className="text-xs text-brand-red hover:text-brand-redDark underline underline-offset-4">
          {t("shop.clearAll")}
        </button>
      </div>

      <Group title={t("shop.category")}>
        {categories.map(c => (
          <Check key={c.slug} checked={filters.categories.includes(c.slug)} onChange={() => toggleCategory(c.slug)}>
            {locale === "fa" ? c.nameFa : c.nameEn}
          </Check>
        ))}
      </Group>

      <Group title={t("shop.priceRange")}>
        <div className="flex items-center gap-2 mt-1">
          <input type="number" value={filters.minPrice ?? ""} placeholder={t("shop.min")}
            onChange={e => upd({ minPrice: e.target.value ? +e.target.value : undefined })}
            className="w-full px-3 py-2 rounded-lg border border-brand-gold/30 bg-white text-sm" />
          <span className="text-ink-300">—</span>
          <input type="number" value={filters.maxPrice ?? ""} placeholder={t("shop.max")}
            onChange={e => upd({ maxPrice: e.target.value ? +e.target.value : undefined })}
            className="w-full px-3 py-2 rounded-lg border border-brand-gold/30 bg-white text-sm" />
        </div>
        <p className="mt-2 text-[11px] text-ink-500">
          {formatToman(bounds.min, locale, t("product.toman"))} — {formatToman(bounds.max, locale, t("product.toman"))}
        </p>
      </Group>

      {origins.length > 0 && (
        <Group title={t("shop.origin")}>
          {origins.map(o => (
            <Check key={o} checked={filters.origins.includes(o)} onChange={() => toggleOrigin(o)}>{o}</Check>
          ))}
        </Group>
      )}

      <Group title={t("shop.sizeWeight")}>
        {sizes.map(s => (
          <Check key={s} checked={filters.sizes.includes(s)} onChange={() => toggleSize(s)}>{s}</Check>
        ))}
      </Group>

      <Group title={t("shop.availability")}>
        <Check checked={filters.inStockOnly} onChange={() => upd({ inStockOnly: !filters.inStockOnly })}>
          {t("shop.inStockOnly")}
        </Check>
      </Group>
    </aside>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-3">{title}</h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer text-sm text-ink-700 hover:text-brand-green">
      <span className={`w-4 h-4 rounded border grid place-items-center transition
        ${checked ? "bg-brand-green border-brand-green" : "border-brand-gold/40 bg-white"}`}>
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#D9B84A" strokeWidth="3">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}