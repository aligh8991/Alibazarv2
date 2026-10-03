import { products as staticProducts } from "@/data/products";
import type { Product } from "@/lib/types";

const KEY = "alibazar.admin.products.v1";
const DELETED_KEY = "alibazar.admin.products.deleted.v1";

type Overlay = Record<string, Product>;

function loadOverlay(): Overlay {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveOverlay(o: Overlay) {
  try {
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch {
    /* ignore */
  }
}

function loadDeleted(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveDeleted(ids: string[]) {
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

/** Merged catalog for storefront + admin */
export function getCatalogProducts(): Product[] {
  const overlay = loadOverlay();
  const deleted = new Set(loadDeleted());
  const byId = new Map<string, Product>();
  staticProducts.forEach((p) => {
    if (!deleted.has(p.id)) byId.set(p.id, p);
  });
  Object.values(overlay).forEach((p) => {
    if (!deleted.has(p.id)) byId.set(p.id, p);
  });
  return Array.from(byId.values());
}

export function getCatalogProduct(idOrSlug: string): Product | undefined {
  return getCatalogProducts().find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function saveProduct(p: Product) {
  const overlay = loadOverlay();
  overlay[p.id] = p;
  saveOverlay(overlay);
  const deleted = loadDeleted().filter((id) => id !== p.id);
  saveDeleted(deleted);
}

export function deleteProduct(id: string) {
  const overlay = loadOverlay();
  delete overlay[id];
  saveOverlay(overlay);
  const deleted = loadDeleted();
  if (!deleted.includes(id)) {
    deleted.push(id);
    saveDeleted(deleted);
  }
}

export function emptyProduct(): Product {
  const id = `custom-${Date.now()}`;
  return {
    id,
    slug: id,
    category: "saffron",
    nameFa: "محصول جدید",
    nameEn: "New product",
    shortDescFa: "",
    shortDescEn: "",
    longDescFa: "",
    longDescEn: "",
    variants: [
      {
        label: "1u",
        labelFa: "۱ واحد",
        labelEn: "1 unit",
        priceToman: 100000,
        stock: "in",
      },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [],
    isBestSeller: false,
    isNew: true,
  };
}
