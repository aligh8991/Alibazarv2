"use client";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { applyFilters, applySort, emptyFilters, getAllProducts, searchProducts, FilterState, SortKey } from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

const PER_PAGE = 9;

export default function ShopPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();

  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState<SortKey>("featured");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible = useMemo(() => {
    let list = getAllProducts();
    list = searchProducts(list, "");
    list = applyFilters(list, filters);
    list = applySort(list, sort);
    return list;
  }, [filters, sort]);

  const pageCount = Math.ceil(visible.length / PER_PAGE);
  const paged = visible.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const sortOpts: { key: SortKey; label: string }[] = [
    { key: "featured", label: t("sort.featured") },
    { key: "newest", label: t("sort.newest") },
    { key: "price-asc", label: t("sort.priceAsc") },
    { key: "price-desc", label: t("sort.priceDesc") },
    { key: "rating", label: t("sort.rating") },
  ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs locale={locale} items={[{ href: `/${locale}/shop`, label: t("nav.shop") }]} />
        <header className="mt-4 mb-8">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">{t("shop.title")}</h1>
          <p className="mt-2 text-ink-500">{t("shop.subtitle")}</p>
        </header>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          <div className="hidden lg:block">
            <ShopFilters filters={filters} onChange={f => { setFilters(f); setPage(1); }} locale={locale} />
          </div>
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <button onClick={() => setDrawerOpen(true)}
                className="lg:hidden px-4 py-2 rounded-full border border-brand-gold/30 text-sm text-brand-green">
                {t("shop.filters")}
              </button>
              <p className="hidden lg:block text-sm text-ink-500">
                {visible.length} {t("shop.results")}
              </p>
              <label className="inline-flex items-center gap-2 text-sm">
                <span className="text-ink-500 hidden sm:inline">{t("shop.sortBy")}</span>
                <select value={sort} onChange={e => setSort(e.target.value as SortKey)}
                  className="px-3 py-2 rounded-full border border-brand-gold/30 bg-white text-brand-green text-sm">
                  {sortOpts.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
                </select>
              </label>
            </div>

            {paged.length === 0 ? (
              <EmptyState title={t("shop.noResults")} subtitle={t("shop.noResultsSub")} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {paged.map(p => <ProductCard key={p.id} p={p} locale={locale} />)}
              </div>
            )}

            {pageCount > 1 && (
              <div className="mt-10 flex justify-center gap-2">
                {Array.from({ length: pageCount }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    className={`min-w-9 h-9 px-2 rounded-full text-sm font-medium border transition
                      ${n === page ? "bg-brand-green text-brand-goldText border-brand-green"
                                   : "border-brand-gold/30 text-brand-green hover:bg-brand-creamDark"}`}>
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-greenDeep/60" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 ltr:left-0 rtl:right-0 w-full max-w-sm bg-white overflow-y-auto p-5">
            <button onClick={() => setDrawerOpen(false)} className="mb-4 text-sm text-brand-green underline">
              {t("shop.close")}
            </button>
            <ShopFilters filters={filters} onChange={f => { setFilters(f); setPage(1); }} locale={locale} />
            <button onClick={() => setDrawerOpen(false)}
              className="mt-6 w-full py-3 rounded-full bg-brand-red text-white font-semibold hover:bg-brand-redDark">
              {t("applyFilters" in {} ? "applyFilters" : "shop.applyFilters")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}