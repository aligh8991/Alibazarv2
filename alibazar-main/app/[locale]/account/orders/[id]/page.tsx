"use client";

import { formatVariantLabel } from "@/lib/products";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountTabs } from "@/components/account/AccountTabs";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { getOrderById } from "@/lib/orders/storage";
import { shippingMethods } from "@/lib/orders/shipping";
import type { Order } from "@/lib/orders/types";
import type { Locale } from "@/lib/types";

export default function OrderDetailPage() {
  const params = useParams<{ locale: Locale; id: string }>();
  const locale = params.locale;
  const t = useT();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    setOrder(getOrderById(params.id) ?? null);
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
        <p className="text-ink-500 mb-4">{t("order.notFound")}</p>
        <Link href={`/${locale}/account`} className="text-brand-red underline">
          {t("account.backToOrders")}
        </Link>
      </Container>
    );
  }

  const ship = shippingMethods.find((m) => m.id === order.shippingMethod);
  const date = new Date(order.createdAt);

  const steps = [
    { key: "placed", labelFa: "ثبت شد", labelEn: "Placed", done: true },
    { key: "confirmed", labelFa: "تأیید شد", labelEn: "Confirmed", done: true },
    { key: "shipped", labelFa: "ارسال شد", labelEn: "Shipped", done: false },
    { key: "delivered", labelFa: "تحویل داده شد", labelEn: "Delivered", done: false },
  ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[
            { href: `/${locale}/account`, label: t("account.title") },
            { href: `/${locale}/account/orders/${order.id}`, label: order.id },
          ]}
        />
        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("account.orderDetail")}
        </h1>
        <AccountTabs locale={locale} />

        <div className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 mb-6">
          <h2 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-5">
            {t("order.tracking")}
          </h2>
          <ol className="flex justify-between relative">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-brand-gold/20" aria-hidden />
            {steps.map((s) => (
              <li key={s.key} className="flex flex-col items-center gap-2 relative z-10 flex-1">
                <div
                  className={`w-8 h-8 rounded-full grid place-items-center text-xs font-bold ${
                    s.done
                      ? "bg-brand-green text-brand-goldText"
                      : "bg-white border-2 border-brand-gold/30 text-ink-300"
                  }`}
                >
                  {s.done ? "✓" : "○"}
                </div>
                <span
                  className={`text-[11px] text-center ${
                    s.done ? "text-brand-green font-medium" : "text-ink-500"
                  }`}
                >
                  {locale === "fa" ? s.labelFa : s.labelEn}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl bg-white border border-brand-gold/20 overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-brand-gold/15">
            <div className="text-xs text-ink-500">{t("order.orderId")}</div>
            <div className="font-mono font-bold text-brand-green text-lg">{order.id}</div>
            <div className="text-xs text-ink-500 mt-1">
              {date.toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}
            </div>
          </div>

          <div className="p-5 sm:p-6 border-b border-brand-gold/15">
            <h2 className="text-xs font-semibold text-brand-green uppercase tracking-wider mb-4">
              {t("order.items")}
            </h2>
            <ul className="space-y-3">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantLabel}`}
                  className="flex justify-between gap-3 text-sm"
                >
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
              {order.address.fullName}
              <br />
              {order.address.address}
              <br />
              {order.address.city} — {order.address.province}
              <br />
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

        <div className="mt-6">
          <Link
            href={`/${locale}/account`}
            className="text-sm text-brand-red underline hover:text-brand-redDark"
          >
            ← {t("account.backToOrders")}
          </Link>
        </div>
      </Container>
    </div>
  );
}