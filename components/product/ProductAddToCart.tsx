"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatToman } from "@/lib/format";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import type { Locale, Product } from "@/lib/types";

export function ProductAddToCart({ p, locale }: { p: Product; locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const v = p.variants[variantIdx];

  const stockLabel =
    v.stock === "in" ? t("product.inStock")
    : v.stock === "low" ? t("product.lowStock")
    : t("product.outOfStock");

  const stockColor =
    v.stock === "in" ? "text-brand-green"
    : v.stock === "low" ? "text-brand-goldText"
    : "text-ink-300";

  const stockDot =
    v.stock === "in" ? "bg-brand-green"
    : v.stock === "low" ? "bg-brand-goldText"
    : "bg-ink-300";

  const handleAdd = () => {
    if (v.stock === "out") return;
    cart.add({
      productId: p.id,
      slug: p.slug,
      variantLabel: v.label,
      priceToman: v.priceToman,
      nameFa: p.nameFa,
      nameEn: p.nameEn,
      image: p.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <div className="mt-6 text-2xl sm:text-3xl font-bold text-brand-red">
        {formatToman(v.priceToman, locale, t("product.toman"))}
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-2">
          {t("product.chooseSize")}
        </p>
        <div className="flex flex-wrap gap-2">
          {p.variants.map((variant, i) => (
            <button
              key={variant.label}
              onClick={() => setVariantIdx(i)}
              disabled={variant.stock === "out"}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition
                ${
                  i === variantIdx
                    ? "bg-brand-green text-brand-goldText border-brand-green"
                    : "border-brand-gold/40 text-brand-green hover:bg-brand-creamDark"
                }
                disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              {variant.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm">
        <span className={`w-2 h-2 rounded-full ${stockDot}`} />
        <span className={`font-medium ${stockColor}`}>{stockLabel}</span>
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          variant="primary"
          size="lg"
          disabled={v.stock === "out"}
          onClick={handleAdd}
          className={`flex-1 justify-center ${added ? "!bg-brand-green" : ""}`}
        >
          {added ? t("product.added") : t("product.addToCart")}
        </Button>

        <button
          aria-label={t("product.wishlistAdd")}
          className="w-14 h-14 rounded-full border border-brand-gold/40 grid place-items-center text-brand-green hover:bg-brand-creamDark transition"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path
              d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}