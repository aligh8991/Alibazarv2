"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  loadSaved,
  removeSaved,
  type SavedItem,
} from "@/lib/cart/savedForLater";
import { useCart } from "@/lib/cart/CartProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/products";
import type { Locale } from "@/lib/types";

export function SavedForLater({ locale }: { locale: Locale }) {
  const cart = useCart();
  const [items, setItems] = useState<SavedItem[]>([]);

  const refresh = () => setItems(loadSaved());

  useEffect(() => {
    refresh();
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="display text-xl text-brand-green mb-4">
        {locale === "fa" ? "ذخیره برای بعد" : "Saved for later"}
      </h2>
      <ul className="rounded-2xl bg-white border border-brand-gold/20 divide-y divide-brand-gold/10">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.variantLabel}`}
            className="flex flex-wrap items-center gap-3 p-4"
          >
            <Link
              href={`/${locale}/product/${item.slug}`}
              className="font-medium text-ink-900 hover:text-brand-green flex-1 min-w-[8rem]"
            >
              {locale === "fa" ? item.nameFa : item.nameEn}
              <span className="block text-xs text-ink-500">
                {formatVariantLabel(item.productId, item.variantLabel, locale)}
              </span>
            </Link>
            <span className="text-sm font-semibold text-brand-red">
              {formatToman(item.priceToman, locale, locale === "fa" ? "تومان" : "Toman")}
            </span>
            <button
              type="button"
              className="min-h-[40px] px-3 rounded-full border border-brand-green text-brand-green text-xs font-medium"
              onClick={() => {
                cart.add({
                  productId: item.productId,
                  slug: item.slug,
                  variantLabel: item.variantLabel,
                  priceToman: item.priceToman,
                  nameFa: item.nameFa,
                  nameEn: item.nameEn,
                  image: item.image,
                });
                removeSaved(item.productId, item.variantLabel);
                refresh();
              }}
            >
              {locale === "fa" ? "به سبد" : "Move to cart"}
            </button>
            <button
              type="button"
              className="min-h-[40px] px-2 text-ink-500 text-xs"
              onClick={() => {
                removeSaved(item.productId, item.variantLabel);
                refresh();
              }}
            >
              {locale === "fa" ? "حذف" : "Remove"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SaveForLaterButton({
  item,
  locale,
  onDone,
}: {
  item: SavedItem;
  locale: Locale;
  onDone?: () => void;
}) {
  return (
    <button
      type="button"
      className="text-xs text-brand-green underline underline-offset-2 min-h-[36px]"
      onClick={() => {
        const { addSaved } = require("@/lib/cart/savedForLater");
        addSaved(item);
        onDone?.();
      }}
    >
      {locale === "fa" ? "ذخیره برای بعد" : "Save for later"}
    </button>
  );
}
