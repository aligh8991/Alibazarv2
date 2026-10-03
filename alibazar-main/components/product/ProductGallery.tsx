"use client";
import { useState } from "react";
import type { Locale, Product } from "@/lib/types";
import { CategoryIcon } from "@/components/ui/CategoryIcons";

export function ProductGallery({ p, locale }: { p: Product; locale: Locale }) {
  const [active, setActive] = useState(0);
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const imgs = p.images.length > 0 ? p.images : [];

  return (
    <div>
      <div className="relative aspect-square rounded-2xl bg-brand-creamDark border border-brand-gold/20 overflow-hidden">
        {imgs[active] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgs[active]}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center pattern-bg">
            <div className="flex flex-col items-center gap-2 text-brand-green/30">
              <CategoryIcon name={p.category} className="w-16 h-16 opacity-50" />
              <span className="display text-3xl text-brand-green/25">{name.split(" ")[0]}</span>
            </div>
          </div>
        )}
      </div>

      {imgs.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {imgs.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={locale === "fa" ? `تصویر ${i + 1}` : `Image ${i + 1}`}
              className={`relative aspect-square rounded-xl overflow-hidden border transition
                ${i === active ? "border-brand-gold ring-1 ring-brand-gold" : "border-brand-gold/20 hover:border-brand-gold/50"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
