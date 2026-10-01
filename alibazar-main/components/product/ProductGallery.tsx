"use client";
import { useState } from "react";
import type { Locale, Product } from "@/lib/types";

export function ProductGallery({ p, locale }: { p: Product; locale: Locale }) {
  const [active, setActive] = useState(0);
  const name = locale === "fa" ? p.nameFa : p.nameEn;

  return (
    <div>
      <div className="relative aspect-square rounded-2xl bg-brand-creamDark pattern-bg border border-brand-gold/20 overflow-hidden">
        <div className="absolute inset-0 grid place-items-center">
          <span className="display text-5xl text-brand-green/25">
            {name.split(" ")[0]}
          </span>
        </div>
      </div>

      {p.images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {p.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1}`}
              className={`aspect-square rounded-xl bg-brand-creamDark pattern-bg border transition
                ${i === active ? "border-brand-gold" : "border-brand-gold/20 hover:border-brand-gold/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}