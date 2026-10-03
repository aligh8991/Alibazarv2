/**
 * Central site configuration.
 * All business facts, contact details, feature flags and placeholders live here.
 * Never invent certifications, phone numbers, prices or reviews elsewhere.
 */

export const siteConfig = {
  brand: {
    nameFa: "علی‌بازار",
    nameEn: "AliBazar",
    taglineFa: "طعم و هنر ایران",
    taglineEn: "Taste & craft of Iran",
  },

  /** Contact — placeholders only. Replace with real values before launch. */
  contact: {
    phone: "021-00000000", // placeholder
    phoneDisplayFa: "۰۲۱-۰۰۰۰۰۰۰۰",
    whatsapp: "989000000000", // placeholder, digits only, no +
    email: "hello@alibazar.example",
    addressFa: "تهران — آدرس فروشگاه (نمونه)",
    addressEn: "Tehran — Store address (placeholder)",
  },

  social: {
    instagram: "https://instagram.com/alibazar",
    twitter: "https://x.com/alibazar",
    telegram: "https://t.me/alibazar",
  },

  /** Free shipping threshold in Toman */
  freeShippingThreshold: 2_000_000,

  /** Discount codes (mock) */
  discounts: {
    ALIBAZAR10: {
      code: "ALIBAZAR10",
      percent: 10,
      firstOrderOnly: true,
      descriptionFa: "۱۰٪ تخفیف اولین سفارش",
      descriptionEn: "10% off first order",
    },
  },

  /**
   * Feature flags — OFF by default.
   * Trust badges and strong claims must stay behind these until verified.
   */
  flags: {
    showTrustBadges: false, // ISO, HACCP, eNamad
    claimBatchTested: false, // "every batch tested"
    claimDirectFromFarmers: false, // "direct from farmers"
  },

  /** SEO / Open Graph placeholders */
  seo: {
    siteUrl: "https://alibazar.example",
    defaultOgImage: "/og-default.png",
  },

  /** Policies last-updated (Jalali year resolved at render time) */
  policies: {
    privacyUpdated: "1404/01/01",
    termsUpdated: "1404/01/01",
    returnsUpdated: "1404/01/01",
  },
} as const;

export type SiteConfig = typeof siteConfig;
