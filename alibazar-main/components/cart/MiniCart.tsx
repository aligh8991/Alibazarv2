"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart/CartProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/formatVariant";
import { products } from "@/data/products";
import type { Locale, Product, ProductVariant } from "@/lib/types";

const FREE_SHIPPING_THRESHOLD = 2_000_000;

interface ResolvedItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export function MiniCart({ locale }: { locale: Locale }) {
  const t = useT();
  const cart = useCart();

  useEffect(() => {
    document.body.style.overflow = cart.isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cart.isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cart.closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cart]);

  if (!cart.isOpen) return null;

  const resolved: ResolvedItem[] = cart.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.label === item.variantLabel);
      if (!variant) return null;
      return { product, variant, quantity: item.quantity };
    })
    .filter((x): x is ResolvedItem => x !== null);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const freeUnlocked = remaining === 0;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-brand-greenDeep/60 animate-fadeIn"
        onClick={cart.closeCart}
      />

      <aside className="absolute top-0 bottom-0 ltr:right-0 rtl:left-0 w-full max-w-md bg-white shadow-drawer flex flex-col animate-slideIn">
        <header className="flex items-center justify-between px-5 py-4 border-b border-brand-gold/20">
          <h2 className="display text-lg font-bold text-brand-green">
            {t("cart.title")}
          </h2>
          <button
            onClick={cart.closeCart}
            aria-label={t("cart.close")}
            className="w-9 h-9 grid place-items-center rounded-full hover:bg-brand-creamDark"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {resolved.length > 0 && (
          <div className="px-5 py-3 border-b border-brand-gold/10 bg-brand-creamDark/40">
            <p className="text-xs text-center mb-2">
              {freeUnlocked ? (
                <span className="text-brand-green font-medium">
                  {t("cart_progress.active")}
                </span>
              ) : (
                <span className="text-ink-700">
                  {t("cart_progress.remaining").replace(
                    "{amount}",
                    formatToman(remaining, locale, t("product.toman"))
                  )}
                </span>
              )}
            </p>
            <div className="h-1 rounded-full bg-brand-gold/20 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  freeUnlocked ? "bg-brand-green" : "bg-brand-gold"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {resolved.length === 0 ? (
          <div className="flex-1 grid place-items-center px-5 text-center">
            <div>
              <div className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-brand-creamDark text-brand-green mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6 6h15l-1.5 9h-12z" />
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="18" cy="20" r="1.5" />
                  <path d="M6 6L5 3H2" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-sm text-ink-500">{t("cart.empty")}</p>
            </div>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {resolved.map(({ product, variant, quantity }) => {
              const name = locale === "fa" ? product.nameFa : product.nameEn;
              return (
                <li
                  key={`${product.id}-${variant.label}`}
                  className="flex gap-3 pb-4 border-b border-brand-gold/10 last:border-0"
                >
                  <div className="w-16 h-16 rounded-xl bg-brand-creamDark pattern-bg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/${locale}/product/${product.slug}`}
                      onClick={cart.closeCart}
                      className="text-sm font-medium text-ink-900 line-clamp-2 hover:text-brand-green"
                    >
                      {name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-500">
                      {t("cart.size")}: {formatVariantLabel(variant.label, locale)}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-brand-gold/30">
                        <button
                          onClick={() =>
                            cart.updateQty(product.id, variant.label, quantity - 1)
                          }
                          className="w-7 h-7 grid place-items-center text-brand-green hover:bg-brand-creamDark rounded-l-full"
                          aria-label="-"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-xs font-medium">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            cart.updateQty(product.id, variant.label, quantity + 1)
                          }
                          className="w-7 h-7 grid place-items-center text-brand-green hover:bg-brand-creamDark rounded-r-full"
                          aria-label="+"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-sm font-bold text-brand-red">
                        {formatToman(
                          variant.priceToman * quantity,
                          locale,
                          t("product.toman")
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => cart.remove(product.id, variant.label)}
                    aria-label={t("cart.remove")}
                    className="self-start p-1 text-ink-300 hover:text-brand-red"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {resolved.length > 0 && (
          <footer className="border-t border-brand-gold/20 p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-500">{t("cart.subtotal")}</span>
              <span className="font-bold text-brand-green">
                {formatToman(cart.subtotal, locale, t("product.toman"))}
              </span>
            </div>
            <Link
              href={`/${locale}/checkout`}
              onClick={cart.closeCart}
              className="block w-full text-center rounded-full bg-brand-red text-white py-3.5 font-semibold hover:bg-brand-redDark transition"
            >
              {t("cart.checkout")}
            </Link>
            <Link
              href={`/${locale}/cart`}
              onClick={cart.closeCart}
              className="block w-full text-center rounded-full border border-brand-green text-brand-green py-3 font-medium hover:bg-brand-green hover:text-white transition"
            >
              {t("cart.viewCart")}
            </Link>
          </footer>
        )}
      </aside>
    </div>
  );
}