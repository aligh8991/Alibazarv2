const KEY = "alibazar.admin.settings.v1";

export type AdminSettings = {
  announcementFa: string;
  announcementEn: string;
  deliverToFa: string;
  deliverToEn: string;
  whatsapp: string;
  freeShippingThreshold: number;
};

const defaults: AdminSettings = {
  announcementFa: "ارسال رایگان برای خرید بالای ۲٬۰۰۰٬۰۰۰ تومان",
  announcementEn: "Free shipping on orders over 2,000,000 Toman",
  deliverToFa: "ارسال به: ایران — سراسر کشور",
  deliverToEn: "Deliver to: Iran — nationwide",
  whatsapp: "989000000000",
  freeShippingThreshold: 2_000_000,
};

export function getSettings(): AdminSettings {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export function saveSettings(s: AdminSettings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
