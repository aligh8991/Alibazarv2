"use client";
import { useEffect } from "react";
import { categories } from "@/data/categories";
import {
  facetOrigins,
  facetSizesForCategories,
  priceBounds,
  FilterState,
  formatSizeLabel,
} from "@/lib/products";
import { formatToman } from "@/lib/format";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale, CategorySlug } from "@/lib/types";

const bounds = priceBounds();
const origins = facetOrigins();

export function ShopFilters({
  filters,
  onChange,
  locale,
  mobileOpen,
  onMobileClose,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  locale: Locale;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const t = useT();
  const sizes = facetSizesForCategories(filters.categories);
  const upd = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMobileClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen, onMobileClose]);

  const toggleCategory = (slug: CategorySlug) => {
    const next = filters.categories.includes(slug)
      ? filters.categories.filter((s) => s !== slug)
      : [...filters.categories, slug];
    upd({ categories: next, sizes: [] });
  };
  const toggleOrigin = (o: string) => {
    const next = filters.origins.includes(o)
      ? filters.origins.filter((x) => x !== o)
      : [...filters.origins, o];
    upd({ origins: next });
  };
  const toggleSize = (s: string) => {
    const next = filters.sizes.includes(s)
      ? filters.sizes.filter((x) => x !== s)
      : [...filters.sizes, s];
    upd({ sizes: next });
  };

  const clear = () =>
    onChange({
      categories: [],
      origins: [],
      sizes: [],
      inStockOnly: false,
      onSale: false,
      minPrice: undefined,
      maxPrice: undefined,
    });

  const body = (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="display text-lg text-brand-green">{t("shop.filters")}</h3>
        <button
          type="button"
          onClick={clear}
          className="text-xs text-brand-red hover:text-brand-redDark underline underline-offset-4 min-h-[44px] px-2"
        >
          {t("shop.clearAll")}
        </button>
      </div>

      <Group title={t("shop.category")}>
        {categories.map((c) => (
          <Check
            key={c.slug}
            checked={filters.categories.includes(c.slug)}
            onChange={() => toggleCategory(c.slug)}
          >
            {locale === "fa" ? c.nameFa : c.nameEn}
          </Check>
        ))}
      </Group>

      <Group title={t("shop.priceRange")}>
        <div className="flex items-center gap-2 mt-1">
          <input
            type="number"
            inputMode="numeric"
            value={filters.minPrice ?? ""}
            placeholder={t("shop.min")}
            onChange={(e) =>
              upd({ minPrice: e.target.value ? +e.target.value : undefined })
            }
            className="input-base min-h-[44px]"
          />
          <span className="text-ink-300">—</span>
          <input
            type="number"
            inputMode="numeric"
            value={filters.maxPrice ?? ""}
            placeholder={t("shop.max")}
            onChange={(e) =>
              upd({ maxPrice: e.target.value ? +e.target.value : undefined })
            }
            className="input-base min-h-[44px]"
          />
        </div>
        <p className="mt-2 text-[11px] text-ink-500">
          {formatToman(bounds.min, locale, t("product.toman"))} —{" "}
          {formatToman(bounds.max, locale, t("product.toman"))}
        </p>
      </Group>

      {origins.length > 0 && (
        <Group title={t("shop.origin")}>
          {origins.map((o) => (
            <Check
              key={o}
              checked={filters.origins.includes(o)}
              onChange={() => toggleOrigin(o)}
            >
              {o}
            </Check>
          ))}
        </Group>
      )}

      {sizes.length > 0 && (
        <Group title={t("shop.sizeWeight")}>
          {sizes.map((s) => (
            <Check
              key={s}
              checked={filters.sizes.includes(s)}
              onChange={() => toggleSize(s)}
            >
              {formatSizeLabel(s, locale)}
            </Check>
          ))}
        </Group>
      )}

      <Group title={t("shop.availability")}>
        <Check
          checked={filters.inStockOnly}
          onChange={() => upd({ inStockOnly: !filters.inStockOnly })}
        >
          {t("shop.inStockOnly")}
        </Check>
      </Group>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block sticky top-24">{body}</aside>

      {/* Mobile bottom sheet */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close"
            onClick={onMobileClose}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto p-5 pb-8 shadow-cardHover animate-slideIn"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ink-300" />
            {body}
            <button
              type="button"
              onClick={onMobileClose}
              className="mt-6 w-full min-h-[48px] rounded-full bg-brand-red text-white font-semibold hover:bg-brand-redDark transition"
            >
              {t("shop.apply") ?? t("shop.filters")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-3">
        {title}
      </h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer text-sm text-ink-700 hover:text-brand-green min-h-[44px] py-1">
      <span
        className={`w-5 h-5 rounded border grid place-items-center transition shrink-0
        ${checked ? "bg-brand-green border-brand-green" : "border-brand-gold/40 bg-white"}`}
      >
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#D9B84A" strokeWidth="3">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}
