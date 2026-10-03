"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ShopFilters } from "@/components/shop/ShopFilters";
import {
  applyFilters,
  applySort,
  emptyFilters,
  getAllProducts,
  searchProducts,
  FilterState,
  SortKey,
} from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";
import { categories } from "@/data/categories";

const PER_PAGE = 9;

export default function ShopPage() {
  const params = useParams<{ locale: Locale }>();
  const searchParams = useSearchParams();
  const locale = params.locale;
  const t = useT();

  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState<SortKey>("featured");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    setQuery(q);
    setPage(1);
  }, [searchParams]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible = useMemo(() => {
    let list = getAllProducts();
    list = searchProducts(list, query);
    list = applyFilters(list, filters);
    list = applySort(list, sort);
    return list;
  }, [filters, sort, query]);

  const pageCount = Math.max(1, Math.ceil(visible.length / PER_PAGE));
  const paged = visible.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const sortOpts: { key: SortKey; label: string }[] = [
    { key: "featured", label: t("sort.featured") },
    { key: "newest", label: t("sort.newest") },
    { key: "price-asc", label: t("sort.priceAsc") },
    { key: "price-desc", label: t("sort.priceDesc") },
    { key: "rating", label: t("sort.rating") },
  ];

  const activeChips: { key: string; label: string; clear: () => void }[] = [];
  filters.categories.forEach((slug) => {
    const c = categories.find((x) => x.slug === slug);
    activeChips.push({
      key: `c-${slug}`,
      label: c ? (locale === "fa" ? c.nameFa : c.nameEn) : slug,
      clear: () => {
        setFilters((f) => ({
          ...f,
          categories: f.categories.filter((s) => s !== slug),
        }));
        setPage(1);
      },
    });
  });
  filters.sizes.forEach((s) => {
    activeChips.push({
      key: `s-${s}`,
      label: s,
      clear: () => {
        setFilters((f) => ({ ...f, sizes: f.sizes.filter((x) => x !== s) }));
        setPage(1);
      },
    });
  });
  if (filters.inStockOnly) {
    activeChips.push({
      key: "stock",
      label: t("shop.inStockOnly"),
      clear: () => {
        setFilters((f) => ({ ...f, inStockOnly: false }));
        setPage(1);
      },
    });
  }

  return (
    <div className="py-6 sm:py-10">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/shop`, label: t("nav.shop") }]}
        />
        <header className="mt-4 mb-6">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("shop.title")}
          </h1>
          <p className="mt-2 text-ink-500">{t("shop.subtitle")}</p>
        </header>

        {/* Search */}
        <div className="mb-6">
          <label htmlFor="shop-search" className="sr-only">
            {t("shop.search") ?? "Search"}
          </label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={t("shop.searchPlaceholder") ?? (locale === "fa" ? "جستجو در فروشگاه…" : "Search the shop…")}
            className="input-base min-h-[48px] max-w-xl"
          />
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          <ShopFilters
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setPage(1);
            }}
            locale={locale}
            mobileOpen={drawerOpen}
            onMobileClose={() => setDrawerOpen(false)}
          />

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden min-h-[44px] px-4 rounded-full border border-brand-gold/40 text-sm font-medium text-brand-green"
              >
                {t("shop.filters")}
              </button>
              <p className="text-sm text-ink-500">
                {visible.length} {t("shop.results")}
              </p>
              <label className="inline-flex items-center gap-2 text-sm min-h-[44px]">
                <span className="text-ink-500 hidden sm:inline">{t("shop.sortBy")}</span>
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value as SortKey);
                    setPage(1);
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-full border border-brand-gold/30 bg-white text-brand-green text-sm"
                >
                  {sortOpts.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {activeChips.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-brand-creamDark text-xs text-brand-green border border-brand-gold/25"
                  >
                    {chip.label}
                    <span aria-hidden>×</span>
                  </button>
                ))}
              </div>
            )}

            {paged.length === 0 ? (
              <EmptyState
                title={t("shop.noResults")}
                subtitle={t("shop.noResultsSub")}
                actionHref={`/${locale}/shop`}
                actionLabel={t("shop.clearAll")}
                onAction={() => {
                  setFilters(emptyFilters);
                  setQuery("");
                  setPage(1);
                }}
              />
            ) : (
              <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-3">
                {paged.map((p) => (
                  <ProductCard key={p.id} p={p} locale={locale} />
                ))}
              </div>
            )}

            {pageCount > 1 && (
              <div className="mt-10 flex justify-center gap-2 flex-wrap">
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={`min-w-[44px] min-h-[44px] px-2 rounded-full text-sm font-medium border transition
                      ${
                        n === page
                          ? "bg-brand-green text-brand-goldText border-brand-green"
                          : "border-brand-gold/30 text-brand-green hover:bg-brand-creamDark"
                      }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
