import { products } from "@/data/products";
import type { Product } from "@/lib/types";

/** Complementary products for "frequently bought together" */
const PAIRS: Record<string, string[]> = {
  "saf-01": ["gift-01", "ros-01"],
  "dat-01": ["nut-01", "gift-01"],
  "hon-01": ["ros-01", "gift-01"],
  "nut-01": ["dat-01", "gift-01"],
  "drf-01": ["nut-01", "gift-01"],
  "sea-01": ["spc-01", "gift-01"],
  "ros-01": ["saf-01", "hon-01"],
  "swt-01": ["gift-01", "nut-01"],
  "spc-01": ["saf-01", "ros-01"],
  "car-01": ["crf-01", "gift-01"],
  "crf-01": ["car-01", "gift-01"],
  "gift-01": ["saf-01", "ros-01"],
};

export function frequentlyBoughtTogether(p: Product, limit = 2): Product[] {
  const ids = PAIRS[p.id] ?? [];
  const found = ids
    .map((id) => products.find((x) => x.id === id))
    .filter((x): x is Product => !!x && x.id !== p.id);
  if (found.length >= limit) return found.slice(0, limit);
  const same = products.filter((x) => x.id !== p.id && x.category === p.category);
  return [...found, ...same]
    .filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i)
    .slice(0, limit);
}
