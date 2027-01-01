"use client";

import { siteConfig } from "@/config/site";
import { qualifiesForFreeShipping } from "@/lib/orders/shipping";
import { formatToman } from "@/lib/format";
import type { Locale } from "@/lib/types";

export function FreeShippingBar({
  subtotal,
  locale,
  tomanLabel,
  freeLabel,
  remainingLabel,
}: {
  subtotal: number;
  locale: Locale;
  tomanLabel: string;
  freeLabel: string;
  remainingLabel: (amount: string) => string;
}) {
  const threshold = siteConfig.freeShippingThreshold;
  const free = qualifiesForFreeShipping(subtotal);
  const remaining = Math.max(0, threshold - subtotal);
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));

  return (
    <div className="rounded-xl bg-gradient-to-l from-brand-creamDark to-white border border-brand-gold/30 p-3 sm:p-4 shadow-soft">
      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm mb-2">
        <span className="font-medium text-brand-green">
          {free ? freeLabel : remainingLabel(formatToman(remaining, locale, tomanLabel))}
        </span>
        {!free && (
          <span className="text-ink-500 tabular-nums">
            {formatToman(subtotal, locale, "")}/{formatToman(threshold, locale, tomanLabel)}
          </span>
        )}
      </div>
      <div className="h-2.5 rounded-full bg-white overflow-hidden border border-brand-gold/20">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${
            free ? "bg-brand-green" : "bg-brand-gold"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
