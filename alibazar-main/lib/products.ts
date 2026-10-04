import { normalizeSearch } from "./normalize";
import { products, minPrice, stockStatus } from "@/data/products";
import type { CategorySlug, Product } from "./types";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export interface FilterState {
  categories: CategorySlug[];
  origins: string[];
  sizes: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly: boolean;
  onSale: boolean;
}
export const emptyFilters: FilterState = {
  categories: [], origins: [], sizes: [], inStockOnly: false, onSale: false,
};

export function getAllProducts(): Product[] {
  if (typeof window !== "undefined") {
    try {
      // dynamic require avoids SSR/localStorage issues
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { getCatalogProducts } = require("@/lib/admin/catalog") as typeof import("@/lib/admin/catalog");
      return getCatalogProducts();
    } catch {
      return products;
    }
  }
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find(p => p.slug === slug);
}

export function getProductsByCategory(cat: CategorySlug): Product[] {
  return products.filter(p => p.category === cat);
}

/** Origins come from the optional `origin` field; skip products that don't have it. */
export function facetOrigins(): string[] {
  const set = new Set<string>();
  products.forEach(p => { if (p.origin) set.add(p.origin); });
  return Array.from(set);
}

export function facetSizes(): string[] {
  const set = new Set<string>();
  products.forEach(p => p.variants.forEach(v => set.add(v.label)));
  return Array.from(set);
}

export function priceBounds(): { min: number; max: number } {
  const mins = products.map(minPrice);
  return { min: Math.min(...mins), max: Math.max(...mins) };
}

export function applyFilters(list: Product[], f: FilterState): Product[] {
  return list.filter(p => {
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.origins.length && (!p.origin || !f.origins.includes(p.origin))) return false;
    if (f.sizes.length && !p.variants.some(v => f.sizes.includes(v.label))) return false;
    const pMin = minPrice(p);
    if (f.minPrice != null && pMin < f.minPrice) return false;
    if (f.maxPrice != null && pMin > f.maxPrice) return false;
    if (f.inStockOnly && stockStatus(p) === "out") return false;
    if (f.onSale && !p.variants.some(v => v.compareAtToman)) return false;
    return true;
  });
}

export function applySort(list: Product[], key: SortKey): Product[] {
  const c = [...list];
  switch (key) {
    case "newest":     return c.sort((a,b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    case "price-asc":  return c.sort((a,b) => minPrice(a) - minPrice(b));
    case "price-desc": return c.sort((a,b) => minPrice(b) - minPrice(a));
    case "rating":     return c.sort((a,b) => b.rating - a.rating);
    default:           return c.sort((a,b) => (b.isBestSeller?1:0) - (a.isBestSeller?1:0));
  }
}

export function searchProducts(list: Product[], q: string): Product[] {
  const n = normalizeSearch(q);
  if (!n) return list;
  return list.filter((p) => {
    const hay = normalizeSearch(
      [p.nameFa, p.nameEn, p.shortDescFa, p.shortDescEn, p.category, p.origin ?? "", p.originFa ?? ""].join(" ")
    );
    return hay.includes(n);
  });
}

/** Sizes relevant to selected categories (or all if none selected) */
export function facetSizesForCategories(cats: CategorySlug[]): string[] {
  const set = new Set<string>();
  const pool =
    cats.length === 0
      ? products
      : products.filter((p) => cats.includes(p.category));
  pool.forEach((p) => p.variants.forEach((v) => set.add(v.label)));
  return Array.from(set);
}

export function relatedProducts(p: Product, limit = 4): Product[] {
  const same = products.filter(x => x.id !== p.id && x.category === p.category);
  const rest = products.filter(x => x.id !== p.id && x.category !== p.category);
  return [...same, ...rest].slice(0, limit);
}

export { minPrice, stockStatus };
/** Localized unit/size label for a cart line (variantLabel is the stable key). */
export function formatVariantLabel(
  productId: string,
  variantLabel: string,
  locale: "fa" | "en"
): string {
  const p = products.find((x) => x.id === productId);
  const v = p?.variants.find((x) => x.label === variantLabel);
  if (!v) return variantLabel;
  return locale === "fa" ? v.labelFa : v.labelEn;
}

/** Localized display for a stable size key (e.g. "500g") in shop filters. */
export function formatSizeLabel(sizeKey: string, locale: "fa" | "en"): string {
  for (const p of products) {
    const v = p.variants.find((x) => x.label === sizeKey);
    if (v) return locale === "fa" ? v.labelFa : v.labelEn;
  }
  return sizeKey;
}
