import type { Product } from "@/lib/types";

/**
 * Placeholder catalog — exactly one product per category.
 * Neutral names/descriptions, no origin/batch claims, rating 0.
 * Prices are placeholders only.
 */
export const products: Product[] = [
  /* ─────────────── SAFFRON ─────────────── */
  {
    id: "saf-01",
    slug: "saffron-placeholder",
    category: "saffron",
    nameFa: "زعفران",
    nameEn: "Saffron",
    shortDescFa: "زعفران ممتاز، مناسب هدیه و سفره خاص",
    shortDescEn: "Quality saffron, carefully packaged",
    longDescFa: "محصول نمونه زعفران. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder saffron product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "1g", labelFa: "۱ گرم", labelEn: "1 g", priceToman: 1_500_000, stock: "in" },
      { label: "5g", labelFa: "۵ گرم", labelEn: "5 g", priceToman: 7_000_000, stock: "in" },
    ],
    batchTested: false,
    isBestSeller: true,
    badge: "bestseller",
    rating: 4.8,
    reviewCount: 126,
    images: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615485500704-1331b5790784?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-15T00:00:00Z",
  },

  /* ─────────────── DATES ─────────────── */
  {
    id: "dat-01",
    slug: "dates-placeholder",
    category: "dates",
    nameFa: "خرما",
    nameEn: "Dates",
    shortDescFa: "خرمای منتخب، نرم و شیرین",
    shortDescEn: "Fresh quality dates",
    longDescFa: "محصول نمونه خرما. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder dates product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 280_000, stock: "in" },
      { label: "1kg", labelFa: "۱ کیلوگرم", labelEn: "1 kg", priceToman: 520_000, stock: "in" },
    ],
    batchTested: false,
    badge: "new",
    isNew: true,
    rating: 4.6,
    reviewCount: 48,
    images: [
      "https://images.unsplash.com/photo-1577003833619-76bbd7f82924?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-14T00:00:00Z",
  },

  /* ─────────────── HONEY ─────────────── */
  {
    id: "hon-01",
    slug: "honey-placeholder",
    category: "honey",
    nameFa: "عسل",
    nameEn: "Honey",
    shortDescFa: "عسل طبیعی با عطر گل‌های کوهی",
    shortDescEn: "Natural honey",
    longDescFa: "محصول نمونه عسل. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder honey product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 450_000, stock: "in" },
      { label: "1kg", labelFa: "۱ کیلوگرم", labelEn: "1 kg", priceToman: 850_000, stock: "in" },
    ],
    batchTested: false,
    badge: "premium",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 89,
    images: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-13T00:00:00Z",
  },

  /* ─────────────── NUTS ─────────────── */
  {
    id: "nut-01",
    slug: "nuts-placeholder",
    category: "nuts",
    nameFa: "آجیل و مغزها",
    nameEn: "Nuts",
    shortDescFa: "آجیل تازه‌برشت، مناسب پذیرایی",
    shortDescEn: "Fresh and roasted nuts",
    longDescFa: "محصول نمونه آجیل. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder nuts product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "250g", labelFa: "۲۵۰ گرم", labelEn: "250 g", priceToman: 320_000, stock: "in" },
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 600_000, stock: "in" },
    ],
    batchTested: false,
    isBestSeller: true,
    badge: "bestseller",
    rating: 4.7,
    reviewCount: 64,
    images: [
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-12T00:00:00Z",
  },

  /* ─────────────── DRIED FRUITS ─────────────── */
  {
    id: "drf-01",
    slug: "dried-fruits-placeholder",
    category: "dried-fruits",
    nameFa: "میوه خشک",
    nameEn: "Dried Fruits",
    shortDescFa: "میوه‌های خشک طبیعی",
    shortDescEn: "Naturally dried fruits",
    longDescFa: "محصول نمونه میوه خشک. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder dried-fruits product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "250g", labelFa: "۲۵۰ گرم", labelEn: "250 g", priceToman: 180_000, stock: "in" },
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 340_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-11T00:00:00Z",
  },

  /* ─────────────── SEAFOOD ─────────────── */
  {
    id: "sea-01",
    slug: "seafood-placeholder",
    category: "seafood",
    nameFa: "خوراک دریایی",
    nameEn: "Seafood",
    shortDescFa: "محصولات دریایی",
    shortDescEn: "Seafood products",
    longDescFa: "محصول نمونه خوراک دریایی. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder seafood product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "250g", labelFa: "۲۵۰ گرم", labelEn: "250 g", priceToman: 420_000, stock: "in" },
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 800_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-10T00:00:00Z",
  },

  /* ─────────────── ROSE & HERBAL ─────────────── */
  {
    id: "ros-01",
    slug: "rose-herbal-placeholder",
    category: "rose-herbal",
    nameFa: "گلاب و دمنوش",
    nameEn: "Rose & Herbal",
    shortDescFa: "گلاب و گیاهان دارویی",
    shortDescEn: "Rose water and herbal teas",
    longDescFa: "محصول نمونه گلاب و دمنوش. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder rose & herbal product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "250ml", labelFa: "۲۵۰ میلی‌لیتر", labelEn: "250 ml", priceToman: 150_000, stock: "in" },
      { label: "500ml", labelFa: "۵۰۰ میلی‌لیتر", labelEn: "500 ml", priceToman: 280_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-09T00:00:00Z",
  },

  /* ─────────────── SWEETS ─────────────── */
  {
    id: "swt-01",
    slug: "sweets-placeholder",
    category: "sweets",
    nameFa: "شیرینی سنتی",
    nameEn: "Traditional Sweets",
    shortDescFa: "شیرینی‌های سنتی ایرانی",
    shortDescEn: "Traditional Persian sweets",
    longDescFa: "محصول نمونه شیرینی. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder sweets product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "250g", labelFa: "۲۵۰ گرم", labelEn: "250 g", priceToman: 220_000, stock: "in", compareAtToman: 260_000 },
      { label: "500g", labelFa: "۵۰۰ گرم", labelEn: "500 g", priceToman: 400_000, stock: "in" },
    ],
    batchTested: false,
    badge: "sale",
    rating: 4.5,
    reviewCount: 31,
    images: [
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-08T00:00:00Z",
  },

  /* ─────────────── SPICES ─────────────── */
  {
    id: "spc-01",
    slug: "spices-placeholder",
    category: "spices",
    nameFa: "ادویه",
    nameEn: "Spices",
    shortDescFa: "ادویه‌های معطر",
    shortDescEn: "Aromatic spices",
    longDescFa: "محصول نمونه ادویه. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder spices product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "50g", labelFa: "۵۰ گرم", labelEn: "50 g", priceToman: 90_000, stock: "in" },
      { label: "100g", labelFa: "۱۰۰ گرم", labelEn: "100 g", priceToman: 160_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-07T00:00:00Z",
  },

  /* ─────────────── CARPETS ─────────────── */
  {
    id: "car-01",
    slug: "carpets-placeholder",
    category: "carpets",
    nameFa: "فرش دستباف",
    nameEn: "Handwoven Carpet",
    shortDescFa: "فرش دستباف ایرانی",
    shortDescEn: "Iranian handwoven carpet",
    longDescFa: "محصول نمونه فرش. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder carpet product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "100x150cm", labelFa: "۱۰۰×۱۵۰ سانتی‌متر", labelEn: "100×150 cm", priceToman: 45_000_000, stock: "in" },
      { label: "150x200cm", labelFa: "۱۵۰×۲۰۰ سانتی‌متر", labelEn: "150×200 cm", priceToman: 85_000_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-06T00:00:00Z",
  },

  /* ─────────────── CRAFTS ─────────────── */
  {
    id: "crf-01",
    slug: "crafts-placeholder",
    category: "crafts",
    nameFa: "صنایع دستی",
    nameEn: "Handicrafts",
    shortDescFa: "صنایع دستی ایرانی",
    shortDescEn: "Iranian handicrafts",
    longDescFa: "محصول نمونه صنایع دستی. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder crafts product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "small", labelFa: "کوچک", labelEn: "Small", priceToman: 350_000, stock: "in" },
      { label: "medium", labelFa: "متوسط", labelEn: "Medium", priceToman: 650_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-05T00:00:00Z",
  },

  /* ─────────────── GIFTS ─────────────── */
  {
    id: "gift-01",
    slug: "gifts-placeholder",
    category: "gifts",
    nameFa: "جعبه هدیه",
    nameEn: "Gift Box",
    shortDescFa: "جعبه هدیه منتخب",
    shortDescEn: "Curated gift box",
    longDescFa: "محصول نمونه جعبه هدیه. توضیحات کامل پس از تکمیل کاتالوگ اضافه می‌شود.",
    longDescEn: "Placeholder gift box product. Full description will be added when the catalog is finalized.",
    variants: [
      { label: "classic", labelFa: "کلاسیک", labelEn: "Classic", priceToman: 1_200_000, stock: "in" },
      { label: "premium", labelFa: "ممتاز", labelEn: "Premium", priceToman: 2_400_000, stock: "in" },
    ],
    batchTested: false,
    rating: 0,
    reviewCount: 0,
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
    ],
    createdAt: "2025-01-04T00:00:00Z",
  },
];

/** Cheapest variant price for cards */
export function minPrice(p: Product): number {
  return Math.min(...p.variants.map((v) => v.priceToman));
}

/** Aggregated stock status */
export function stockStatus(p: Product): "in" | "low" | "out" {
  if (p.variants.every((v) => v.stock === "out")) return "out";
  if (p.variants.some((v) => v.stock === "low")) return "low";
  return "in";
}
