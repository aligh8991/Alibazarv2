export type Locale = "fa" | "en";
export type Direction = "rtl" | "ltr";

export type CategorySlug =
  | "saffron"
  | "dates"
  | "honey"
  | "nuts"
  | "dried-fruits"
  | "seafood"
  | "rose-herbal"
  | "sweets"
  | "spices"
  | "carpets"
  | "crafts"
  | "gifts";

export type StockStatus = "in" | "low" | "out";
export type BadgeKind = "sale" | "new" | "premium" | "bestseller";

export interface Category {
  slug: CategorySlug;
  nameFa: string;
  nameEn: string;
  icon: string;
  /** Optional photo for category tiles */
  image?: string;
}

export interface ProductVariant {
  /** Display key (e.g. "1g", "500g") */
  label: string;
  /** Persian unit label (گرم / کیلوگرم / میلی‌لیتر / سانتی‌متر) */
  labelFa: string;
  /** English unit label (g / kg / ml / cm) */
  labelEn: string;
  priceToman: number;
  compareAtToman?: number;
  stock: StockStatus;
}

export interface Product {
  id: string;
  slug: string;
  category: CategorySlug;
  nameFa: string;
  nameEn: string;
  shortDescFa: string;
  shortDescEn: string;
  longDescFa: string;
  longDescEn: string;
  variants: ProductVariant[];

  // Optional — no invented claims
  origin?: string;
  originFa?: string;
  shelfLifeFa?: string;
  shelfLifeEn?: string;
  storageTipsFa?: string;
  storageTipsEn?: string;

  batchTested: boolean;
  batchCode?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  badge?: BadgeKind;
  rating: number;
  reviewCount: number;
  images: string[];
  /** ISO date for newest sort */
  createdAt?: string;

  carpet?: {
    dimensions: string;
    materialsFa: string;
    materialsEn: string;
    knotDensity: string;
    certificateFa: string;
    certificateEn: string;
  };
}
