/** Save for later — localStorage list (not in cart) */

export type SavedItem = {
  productId: string;
  slug: string;
  variantLabel: string;
  priceToman: number;
  nameFa: string;
  nameEn: string;
  image?: string;
};

const KEY = "alibazar.savedForLater.v1";

export function loadSaved(): SavedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSaved(items: SavedItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
}

export function addSaved(item: SavedItem) {
  const list = loadSaved().filter(
    (x) => !(x.productId === item.productId && x.variantLabel === item.variantLabel)
  );
  list.unshift(item);
  saveSaved(list.slice(0, 20));
}

export function removeSaved(productId: string, variantLabel: string) {
  saveSaved(
    loadSaved().filter(
      (x) => !(x.productId === productId && x.variantLabel === variantLabel)
    )
  );
}
