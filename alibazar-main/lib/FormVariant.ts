import type { Locale } from "./types";

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toFa(s: string): string {
  return s.replace(/[0-9]/g, (d) => FA_DIGITS[+d]);
}

/**
 * Format a variant label like "500g", "1kg", "500ml", "1L", "100×150 cm"
 * for display in the given locale.
 */
export function formatVariantLabel(label: string, locale: Locale): string {
  if (locale !== "fa") return label;

  const trimmed = label.trim();

  // kg — كيلوگرم (must be checked before g)
  const kgMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*kg$/i);
  if (kgMatch) return `${toFa(kgMatch[1])} کیلوگرم`;

  // g — گرم
  const gMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*g$/i);
  if (gMatch) return `${toFa(gMatch[1])} گرم`;

  // ml — ميلي‌ليتر
  const mlMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*ml$/i);
  if (mlMatch) return `${toFa(mlMatch[1])} میلی‌لیتر`;

  // L — ليتر
  const lMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*L$/i);
  if (lMatch) return `${toFa(lMatch[1])} لیتر`;

  // cm — سانتی‌متر
  const cmMatch = trimmed.match(/^(\d+)\s*×\s*(\d+)\s*cm$/);
  if (cmMatch) return `${toFa(cmMatch[1])}×${toFa(cmMatch[2])} سانتی‌متر`;

  // Fallback: Persian-ize the digits but leave the rest as-is
  return toFa(trimmed);
}