import { categories } from "@/data/categories";
import type { Locale } from "@/lib/types";
import type { Order } from "@/lib/orders/types";

export function categoryLabel(slug: string, locale: Locale): string {
  const c = categories.find((x) => x.slug === slug);
  if (!c) return slug;
  return locale === "fa" ? c.nameFa : c.nameEn;
}

export function orderStatusLabel(status: Order["status"] | string, locale: Locale): string {
  const map: Record<string, { fa: string; en: string }> = {
    placed: { fa: "ثبت‌شده", en: "Placed" },
    confirmed: { fa: "تأیید / پرداخت", en: "Confirmed" },
    shipped: { fa: "ارسال‌شده", en: "Shipped" },
    delivered: { fa: "تحویل‌شده", en: "Delivered" },
    cancelled: { fa: "لغو شده", en: "Cancelled" },
  };
  const m = map[status];
  if (!m) return status;
  return locale === "fa" ? m.fa : m.en;
}

export function stockLabel(stock: string, locale: Locale): string {
  const map: Record<string, { fa: string; en: string }> = {
    in: { fa: "موجود", en: "In stock" },
    low: { fa: "کم‌موجود", en: "Low stock" },
    out: { fa: "ناموجود", en: "Out of stock" },
  };
  const m = map[stock];
  if (!m) return stock;
  return locale === "fa" ? m.fa : m.en;
}

export function reviewStatusLabel(status: string, locale: Locale): string {
  const map: Record<string, { fa: string; en: string }> = {
    pending: { fa: "در انتظار", en: "Pending" },
    approved: { fa: "تأیید شده", en: "Approved" },
    hidden: { fa: "مخفی", en: "Hidden" },
  };
  const m = map[status];
  if (!m) return status;
  return locale === "fa" ? m.fa : m.en;
}
