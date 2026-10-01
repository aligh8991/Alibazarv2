"use client";

import { createContext, useContext, useMemo } from "react";
import fa from "@/locales/fa.json";
import en from "@/locales/en.json";
import type { Locale } from "@/lib/types";

const dictionaries = { fa, en } as const;

type Translator = (key: string) => string;

const LanguageContext = createContext<Translator | null>(null);

export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = useMemo<Translator>(() => {
    const dict = dictionaries[locale];
    return (key: string) =>
      key.split(".").reduce<any>((acc, k) => (acc ? acc[k] : undefined), dict) ?? key;
  }, [locale]);

  return <LanguageContext.Provider value={t}>{children}</LanguageContext.Provider>;
}

export function useT(): Translator {
  const t = useContext(LanguageContext);
  if (!t) return (key) => key;
  return t;
}