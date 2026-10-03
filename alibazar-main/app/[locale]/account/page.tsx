"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountTabs } from "@/components/account/AccountTabs";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { getAllOrders } from "@/lib/orders/storage";
import { shippingMethods } from "@/lib/orders/shipping";
import type { Order } from "@/lib/orders/types";
import type { Locale } from "@/lib/types";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();
  const { user, ready } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/${locale}/account/login`);
      return;
    }
    setOrders(getAllOrders());
  }, [ready, user, locale, router]);

  if (!ready || !user) {
    return (
      <Container className="py-20 text-center text-ink-500 text-sm">
        {locale === "fa" ? "در حال انتقال به ورود…" : "Redirecting to sign in…"}
      </Container>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/account`, label: t("account.title") }]}
        />
        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("account.title")}
        </h1>
        <AccountTabs locale={locale} />

        {orders === null ? (
          <p className="text-ink-500 text-center py-12">{t("checkout.loading")}</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-brand-green font-medium mb-2">{t("account.ordersEmpty")}</p>
            <p className="text-ink-500 text-sm mb-6 max-w-sm mx-auto">{t("account.ordersEmptyHint")}</p>
            <Link
              href={`/${locale}/shop`}
              className="inline-block rounded-full bg-brand-red text-white hover:bg-brand-redDark px-8 py-3 font-semibold hover:bg-brand-greenDeep transition"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {orders.map((o) => {
              const ship = shippingMethods.find((m) => m.id === o.shippingMethod);
              return (
                <li key={o.id}>
                  <Link
                    href={`/${locale}/account/orders/${o.id}`}
                    className="block rounded-2xl bg-white border border-brand-gold/20 p-5 hover:border-brand-gold hover:shadow-card transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-ink-500">{t("order.orderId")}</div>
                        <div className="font-mono font-bold text-brand-green">{o.id}</div>
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-green text-brand-goldText">
                        {t("order.statusPlaced")}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-700">
                      <span>{o.items.length} {t("account.itemsCount")}</span>
                      <span>
                        {ship
                          ? locale === "fa"
                            ? ship.nameFa
                            : ship.nameEn
                          : o.shippingMethod}
                      </span>
                      <span className="font-bold text-brand-red">
                        {formatToman(o.total, locale, t("product.toman"))}
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-ink-500">
                      {new Date(o.createdAt).toLocaleDateString(
                        locale === "fa" ? "fa-IR" : "en-US"
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </div>
  );
}