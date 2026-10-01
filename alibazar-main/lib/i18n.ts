import fa from "@/locales/fa.json";
import en from "@/locales/en.json";
import type { Locale, Direction } from "./types";

const dictionaries = { fa, en } as const;
export const locales: Locale[] = ["fa", "en"];
export const defaultLocale: Locale = "fa";

export function getDictionary(locale: Locale) { return dictionaries[locale]; }
export function dir(locale: Locale): Direction { return locale === "fa" ? "rtl" : "ltr"; }

export function makeT(dict: any) {
  return (key: string): string =>
      key.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), dict) ?? key;
      }