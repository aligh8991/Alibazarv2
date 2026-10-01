"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/types";

/**
 * Sets lang and dir on the root <html> element (owned by app/layout.tsx).
 * Avoids nested <html>/<body> while keeping correct attributes per locale.
 */
export function LocaleHtmlAttributes({
  locale,
  dir,
  children,
}: {
  locale: Locale;
  dir: "rtl" | "ltr";
  children: React.ReactNode;
}) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
  }, [locale, dir]);

  return <>{children}</>;
}
