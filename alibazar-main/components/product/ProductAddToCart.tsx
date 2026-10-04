"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { formatToman } from "@/lib/format";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { useWishlist } from "@/lib/wishlist/WishlistProvider";
import type { Locale, Product } from "@/lib/types";

export function ProductAddToCart({ p, locale }: { p: Product; locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const { toast } = useToast();
  const wishlist = useWishlist();
  const firstInStock = Math.max(
    0,
    p.variants.findIndex((v) => v.stock !== "out")
  );
  const [variantIdx, setVariantIdx] = useState(firstInStock >= 0 ? firstInStock : 0);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  const v = p.variants[variantIdx] ?? p.variants[0];
  const wished = wishlist.has(p.id);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stockLabel =
    v.stock === "in"
      ? t("product.inStock")
      : v.stock === "low"
        ? t("product.lowStock")
        : t("product.outOfStock");

  const stockColor =
    v.stock === "in"
      ? "text-brand-green"
      : v.stock === "low"
        ? "text-brand-goldText"
        : "text-ink-300";

  const stockDot =
    v.stock === "in"
      ? "bg-brand-green"
      : v.stock === "low"
        ? "bg-brand-goldText"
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
      image: p.images[0] ?? "",
    });
    setAdded(true);
    toast(t("product.added"), {
      actionLabel: t("nav.cart"),
      onAction: () => cart.openCart(),
      secondaryLabel: locale === "fa" ? "ادامه خرید" : "Continue shopping",
      onSecondary: () => {},
    });
    setTimeout(() => setAdded(false), 1500);
  };

  const sizeLabel = (label: string) => {
    const found = p.variants.find((x) => x.label === label);
    if (!found) return label;
    return locale === "fa" ? found.labelFa : found.labelEn;
  };

  return (
    <>
      <div className="mt-6 text-2xl sm:text-3xl font-bold text-brand-red">
        {formatToman(v.priceToman, locale, t("product.toman"))}
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-3">
          {t("product.chooseSize")}
        </p>
        <div className="flex flex-wrap gap-2">
          {p.variants.map((variant, i) => (
            <button
              key={variant.label}
              type="button"
              onClick={() => setVariantIdx(i)}
              disabled={variant.stock === "out"}
              className={`min-h-[44px] px-5 py-2.5 rounded-full text-sm font-medium border transition duration-200
                ${
                  i === variantIdx
                    ? "bg-brand-green text-brand-goldText border-brand-green"
                    : "border-brand-gold/40 text-brand-green hover:bg-brand-creamDark"
                }
                disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              {locale === "fa" ? variant.labelFa : variant.labelEn}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm">
        <span className={`w-2 h-2 rounded-full ${stockDot}`} />
        <span className={stockColor}>{stockLabel}</span>
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={handleAdd}
          disabled={v.stock === "out"}
          className={`flex-1 justify-center min-h-[48px] ${added ? "!bg-brand-green" : ""}`}
        >
          {added ? t("product.added") : t("product.addToCart")}
        </Button>
        <button
          type="button"
          aria-label={t("product.wishlistAdd")}
          onClick={() => wishlist.toggle(p.id)}
          className="w-14 h-14 min-w-[56px] rounded-full border border-brand-gold/40 grid place-items-center text-brand-green hover:bg-brand-creamDark transition duration-200"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={wished ? "var(--brand-red)" : "none"}
            stroke={wished ? "var(--brand-red)" : "currentColor"}
            strokeWidth="1.8"
            aria-hidden
          >
            <path
              d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Sticky mobile CTA */}
      <div
        className={`fixed inset-x-0 bottom-[4.5rem] md:bottom-0 z-40 border-t border-brand-gold/20 bg-white/95 backdrop-blur px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-250 ease-out md:hidden
          ${showSticky ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <div className="flex-1 min-w-0">
            <div className="text-xs text-ink-500 truncate">
              {locale === "fa" ? p.nameFa : p.nameEn} · {sizeLabel(v.label)}
            </div>
            <div className="font-bold text-brand-red text-sm">
              {formatToman(v.priceToman, locale, t("product.toman"))}
            </div>
          </div>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleAdd}
            disabled={v.stock === "out"}
            className="shrink-0 min-h-[44px] min-w-[120px]"
          >
            {added ? t("product.added") : t("product.addToCart")}
          </Button>
        </div>
      </div>
    </>
  );
}
