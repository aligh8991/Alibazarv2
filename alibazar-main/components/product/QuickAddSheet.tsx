"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatToman } from "@/lib/format";
import { useCart } from "@/lib/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale, Product, ProductVariant } from "@/lib/types";

export function QuickAddSheet({
  p,
  locale,
  open,
  onClose,
}: {
  p: Product;
  locale: Locale;
  open: boolean;
  onClose: () => void;
}) {
  const t = useT();
  const cart = useCart();
  const { toast } = useToast();
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const available = p.variants.filter((v) => v.stock !== "out");
  const [variant, setVariant] = useState<ProductVariant | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (open) {
      setVariant(available[0] ?? p.variants[0] ?? null);
      setQty(1);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open, p.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const v = variant;
  const canAdd = v && v.stock !== "out";

  const add = () => {
    if (!v || v.stock === "out") return;
    cart.add(
      {
        productId: p.id,
        slug: p.slug,
        variantLabel: v.label,
        priceToman: v.priceToman,
        nameFa: p.nameFa,
        nameEn: p.nameEn,
        image: p.images[0] ?? "",
      },
      qty
    );
    toast(t("product.added"), {
      actionLabel: t("nav.cart"),
      onAction: () => cart.openCart(),
      secondaryLabel: locale === "fa" ? "ادامه خرید" : "Continue shopping",
      onSecondary: () => {},
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end sm:justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label={locale === "fa" ? "بستن" : "Close"}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={locale === "fa" ? "انتخاب اندازه" : "Choose size"}
        className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white shadow-cardHover max-h-[88vh] overflow-y-auto animate-slideIn"
      >
        <div className="sticky top-0 bg-white border-b border-brand-gold/15 px-4 py-3 flex items-center justify-between z-10">
          <h2 className="font-semibold text-brand-green text-sm sm:text-base">
            {locale === "fa" ? "انتخاب وزن / اندازه" : "Choose size / weight"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] grid place-items-center rounded-full hover:bg-brand-creamDark text-ink-500"
            aria-label={locale === "fa" ? "بستن" : "Close"}
          >
            ×
          </button>
        </div>

        <div className="p-4 flex gap-3 border-b border-brand-gold/10">
          <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-brand-creamDark border border-brand-gold/15">
            {p.images[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.images[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1">
            <Link
              href={`/${locale}/product/${p.slug}`}
              onClick={onClose}
              className="font-medium text-ink-900 text-sm leading-snug hover:text-brand-green line-clamp-2"
            >
              {name}
            </Link>
            {v && (
              <p className="mt-1 text-base font-bold text-brand-red">
                {formatToman(v.priceToman * qty, locale, t("product.toman"))}
              </p>
            )}
            <p className="text-[11px] text-ink-500 mt-0.5">
              {locale === "fa" ? p.shortDescFa : p.shortDescEn}
            </p>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <p className="text-xs font-semibold text-brand-green mb-2">
              {locale === "fa" ? "اندازه / وزن" : "Size / weight"}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.variants.map((opt) => {
                const selected = v?.label === opt.label;
                const out = opt.stock === "out";
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={out}
                    onClick={() => setVariant(opt)}
                    className={`min-h-[44px] px-3.5 rounded-full text-sm border transition
                      ${
                        selected
                          ? "border-brand-green bg-brand-green text-brand-goldText font-semibold"
                          : "border-brand-gold/30 text-ink-800 hover:border-brand-green"
                      }
                      ${out ? "opacity-40 line-through cursor-not-allowed" : ""}`}
                  >
                    {locale === "fa" ? opt.labelFa : opt.labelEn}
                    <span className="block text-[10px] opacity-80 font-normal">
                      {formatToman(opt.priceToman, locale, t("product.toman"))}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-brand-green">
              {locale === "fa" ? "تعداد" : "Quantity"}
            </p>
            <div className="inline-flex items-center rounded-full border border-brand-gold/30">
              <button
                type="button"
                className="min-w-[44px] min-h-[44px] grid place-items-center text-lg"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="-"
              >
                −
              </button>
              <span className="w-10 text-center font-medium tabular-nums">{qty}</span>
              <button
                type="button"
                className="min-w-[44px] min-h-[44px] grid place-items-center text-lg"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="+"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 p-4 bg-white border-t border-brand-gold/15 flex flex-col gap-2">
          <button
            type="button"
            disabled={!canAdd}
            onClick={add}
            className="w-full min-h-[52px] rounded-full bg-brand-red text-white font-semibold text-sm hover:bg-brand-redDark disabled:opacity-40 transition"
          >
            {locale === "fa" ? "افزودن به سبد" : "Add to cart"}
            {v
              ? ` · ${formatToman(v.priceToman * qty, locale, t("product.toman"))}`
              : ""}
          </button>
          <Link
            href={`/${locale}/product/${p.slug}`}
            onClick={onClose}
            className="text-center text-xs text-brand-green underline py-2 min-h-[40px]"
          >
            {locale === "fa" ? "مشاهده جزئیات محصول" : "View product details"}
          </Link>
        </div>
      </div>
    </div>
  );
}
