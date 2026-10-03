import type { Locale } from "./types";
const faDigits = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
const FA_THIN = "٬";

export function formatNumber(n: number, locale: Locale): string {
  const s = n.toLocaleString("en-US");
    if (locale === "fa") return s.replace(/,/g, FA_THIN).replace(/\d/g, d => faDigits[+d]);
      return s;
      }
      export function formatToman(n: number, locale: Locale, label = "تومان"): string {
        return `${formatNumber(n, locale)} ${label}`;
        }