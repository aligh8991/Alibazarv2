"use client";

import { formatVariantLabel } from "@/lib/products";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import { formatToman } from "@/lib/format";
import { getOrderById } from "@/lib/orders/storage";
import { shippingMethods } from "@/lib/orders/shipping";
import type { Order } from "@/lib/orders/types";
import type { Locale } from "@/lib/types";

export default function OrderPage() {
  const params = useParams<{ locale: Locale; id: string }>();
  const locale = params.locale;
  const t = useT();
  const cart = useCart();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  // Load the order + clear the cart on mount
  useEffect(() => {
    const found = getOrderById(params.id) ?? null;
    setOrder(found);
    if (found) {
      cart.clear();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  if (order === undefined) {
    return (
      <Container className="py-20 text-center text-ink-500">
        {t("checkout.loading")}
      </Container>
    );
  }

  if (order === null) {
    return (
      <Container className="py-20 text-center">
        <h1 className="display text-2xl text-brand-green mb-4">
          {t("order.notFound")}
        </h1>
        <Link
          href={`/${locale}/shop`}
          className="inline-block mt-2 text-brand-red underline"
        >
          {t("cart.continueShopping")}
        </Link>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              <button
                type="button"
                className="min-h-[44px] px-6 rounded-full bg-brand-red text-white text-sm font-semibold hover:bg-brand-redDark transition"
                onClick={() => {
                  order.items.forEach((item) => {
                    cart.add(
                      {
                        productId: item.productId,
                        slug: item.slug,
                        variantLabel: item.variantLabel,
                        priceToman: item.priceToman,
                        nameFa: item.nameFa,
                        nameEn: item.nameEn,
                      },
                      item.quantity
                    );
                  });
                  cart.openCart();
                }}
              >
                {locale === "fa" ? "خرید دوباره" : "Buy again"}
              </button>
            </div>

      </Container>
    );
  }

  const ship = shippingMethods.find((m) => m.id === order.shippingMethod);
  // buy-again uses cart

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="max-w-2xl mx-auto">

          {/* Tracking steps */}
          <ol className="order-steps mb-8 grid grid-cols-4 gap-1 sm:gap-2 text-center">
            {(
              locale === "fa"
                ? ["ثبت شد", "پرداخت", "ارسال", "تحویل"]
                : ["Placed", "Paid", "Shipped", "Delivered"]
            ).map((label, i) => {
              const done = i === 0; // mock: only placed until real payments
              return (
                <li key={label} className="flex flex-col items-center gap-1.5">
                  <span
                    className={`w-8 h-8 rounded-full grid place-items-center text-xs font-bold border-2 ${
                      done
                        ? "bg-brand-green border-brand-green text-brand-goldText"
                        : "border-brand-gold/40 text-ink-500 bg-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-[10px] sm:text-xs ${done ? "text-brand-green font-semibold" : "text-ink-500"}`}>
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="text-center mb-10">
            <div className="mx-auto w-20 h-20 grid place-items-center rounded-full bg-brand-green text-brand-goldText mb-5">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className="display text-3xl sm:text-4xl text-brand-green mb-3">
              {t("order.thanks")}
            </h1>
            <p className="text-ink-500 text-sm">
              {t("order.confirmMsg")}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-brand-gold/20 overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-brand-gold/15 flex justify-between items-center flex-wrap gap-3">
              <div>
                <div className="text-xs text-ink-500">{t("order.orderId")}</div>
                <div className="font-mono font-bold text-brand-green text-lg">{order.id}</div>
              </div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-green text-brand-goldText">
                {t("order.statusPlaced")}
              </span>
            </div>

            <div className="p-5 sm:p-6 border-b border-brand-gold/15">
              <h2 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-4">
                {t("order.items")}
              </h2>
              <ul className="space-y-3">
                {order.items.map((item) => (
                  <li key={`${item.productId}-${item.variantLabel}`} className="flex justify-between gap-3 text-sm">
                    <div className="min-w-0 flex-1">
                      <div className="text-ink-900 line-clamp-2">
                        {locale === "fa" ? item.nameFa : item.nameEn}
                      </div>
                      <div className="text-xs text-ink-500 mt-0.5">
                        {formatVariantLabel(item.productId, item.variantLabel, locale)} × {item.quantity}
                      </div>
                    </div>
                    <div className="font-medium whitespace-nowrap">
                      {formatToman(item.priceToman * item.quantity, locale, t("product.toman"))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 sm:p-6 border-b border-brand-gold/15">
              <h2 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-3">
                {t("order.shippingTo")}
              </h2>
              <p className="text-sm text-ink-700 leading-7">
                {order.address.fullName}<br />
                {order.address.address}<br />
                {order.address.city} — {order.address.province}<br />
                <span dir="ltr">{order.address.phone}</span>
              </p>
            </div>

            <div className="p-5 sm:p-6 border-b border-brand-gold/15">
              <h2 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-3">
                {t("checkout.shippingMethod")}
              </h2>
              <p className="text-sm text-ink-700">
                {ship ? (locale === "fa" ? ship.nameFa : ship.nameEn) : order.shippingMethod} ·{" "}
                {locale === "fa" ? ship?.etaFa : ship?.etaEn}
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ink-500">{t("cart.subtotal")}</span>
                <span>{formatToman(order.subtotal, locale, t("product.toman"))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink-500">{t("cart.shipping")}</span>
                <span>{formatToman(order.shippingCost, locale, t("product.toman"))}</span>
              </div>
              <div className="pt-2 border-t border-brand-gold/15 flex justify-between">
                <span className="font-semibold text-brand-green">{t("cart.total")}</span>
                <span className="font-bold text-brand-red text-lg">
                  {formatToman(order.total, locale, t("product.toman"))}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href={`/${locale}/shop`}
              className="inline-block rounded-full bg-brand-red text-white px-8 py-3 font-semibold hover:bg-brand-redDark transition"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}