/** Persian/Arabic text & digit normalization for search and forms */

const ARABIC_YEH = /\u064A/g; // ي
const PERSIAN_YEH = "\u06CC"; // ی
const ARABIC_KEH = /\u0643/g; // ك
const PERSIAN_KEH = "\u06A9"; // ک
const ZWNJ = /\u200C/g;

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toEnglishDigits(input: string): string {
  return input.replace(/[۰-۹٠-٩]/g, (d) => {
    const fi = FA_DIGITS.indexOf(d);
    if (fi >= 0) return String(fi);
    const ai = AR_DIGITS.indexOf(d);
    if (ai >= 0) return String(ai);
    return d;
  });
}

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[+d] ?? d);
}

/** Normalize for search: ی/ك, digits, strip ZWNJ, lowercase, collapse spaces */
export function normalizeSearch(q: string): string {
  return toEnglishDigits(q)
    .replace(ARABIC_YEH, PERSIAN_YEH)
    .replace(ARABIC_KEH, PERSIAN_KEH)
    .replace(ZWNJ, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/** Iranian mobile: 09xxxxxxxxx (11 digits) */
export function isValidIranMobile(raw: string): boolean {
  const d = toEnglishDigits(raw).replace(/\D/g, "");
  return /^09\d{9}$/.test(d);
}

/** 10-digit Iranian postal code */
export function isValidIranPostal(raw: string): boolean {
  const d = toEnglishDigits(raw).replace(/\D/g, "");
  return /^\d{10}$/.test(d);
}

export function normalizeMobile(raw: string): string {
  return toEnglishDigits(raw).replace(/\D/g, "").slice(0, 11);
}

export function normalizePostal(raw: string): string {
  return toEnglishDigits(raw).replace(/\D/g, "").slice(0, 10);
}
