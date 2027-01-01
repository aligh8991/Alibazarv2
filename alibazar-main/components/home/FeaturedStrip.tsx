"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale, Product } from "@/lib/types";
import { formatToman } from "@/lib/format";
import { minPrice } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";

/**
 * Slow auto-advancing featured strip — motion without clutter.
 * Pauses on hover / focus; respects reduced motion.
 */
export function FeaturedStrip({
  products,
  locale,
  tomanLabel,
}: {
  products: Product[];
  locale: Locale;
  tomanLabel: string;
}) {
  const items = products.slice(0, 6);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length < 2 || paused) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % items.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [items.length, paused]);

  if (items.length === 0) return null;
  const p = items[idx];
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const desc = locale === "fa" ? p.shortDescFa : p.shortDescEn;

  return (
    <section
      className="border-y border-brand-gold/20 bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
          <Link
            href={`/${locale}/product/${p.slug}`}
            className="relative w-full sm:w-40 h-40 sm:h-36 rounded-2xl overflow-hidden border border-brand-gold/20 shrink-0 shadow-soft group"
          >
            {p.images[0] ? (
              <ProductImage
                src={p.images[0]}
                alt={name}
                className="absolute inset-0"
                imgClassName="transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-brand-creamDark" />
            )}
          </Link>
          <div className="flex-1 min-w-0 text-start">
            <p className="text-xs tracking-widest uppercase text-brand-goldDark mb-1">
              {locale === "fa" ? "پیشنهاد ویژه" : "Featured"}
            </p>
            <Link href={`/${locale}/product/${p.slug}`}>
              <h3 className="text-lg sm:text-xl font-semibold text-brand-green hover:text-brand-greenSoft transition">
                {name}
              </h3>
            </Link>
            <p className="mt-1 text-sm text-ink-500 line-clamp-2">{desc}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="font-bold text-brand-green tabular-nums">
                {formatToman(minPrice(p), locale, tomanLabel)}
              </span>
              <Link
                href={`/${locale}/product/${p.slug}`}
                className="inline-flex min-h-[40px] items-center px-4 rounded-full bg-brand-red text-white text-sm font-medium hover:bg-brand-redDark active:scale-[0.98] transition"
              >
                {locale === "fa" ? "مشاهده" : "View"}
              </Link>
            </div>
          </div>
          <div className="flex sm:flex-col gap-2 justify-center" role="tablist" aria-label="Featured">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === idx ? "w-8 bg-brand-gold" : "w-2.5 bg-brand-gold/30 hover:bg-brand-gold/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
