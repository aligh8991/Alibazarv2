const KEY = "alibazar.admin.discounts.v1";

export type Discount = {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder?: number;
  expiresAt?: string;
  active: boolean;
};

export function getDiscounts(): Discount[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDiscounts(list: Discount[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export function upsertDiscount(d: Discount) {
  const list = getDiscounts().filter((x) => x.id !== d.id);
  list.unshift(d);
  saveDiscounts(list);
}

export function deleteDiscount(id: string) {
  saveDiscounts(getDiscounts().filter((x) => x.id !== id));
}
