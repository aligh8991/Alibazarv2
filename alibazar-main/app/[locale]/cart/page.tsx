"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { useCart } from "@/lib/cart/CartProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/products";
import { addSaved } from "@/lib/cart/savedForLater";
import { SavedForLater } from "@/components/cart/SavedForLater";
import { estimateDeliveryLabel } from "@/lib/shippingEta";
import { FreeShippingBar } from "@/components/ui/FreeShippingBar";
import type { Locale } from "@/lib/types";

export default function CartPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();
  const cart = useCart();

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/cart`, label: t("cart.title") }]}
        />

        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("cart.title")}
        </h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-20">
            <div className="mx-auto w-20 h-20 grid place-items-center rounded-full bg-brand-creamDark text-brand-green mb-5">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6h15l-1.5 9h-12z" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M6 6L5 3H2" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-lg text-brand-green font-medium mb-2">{t("cart.empty")}</p>
            <p className="text-ink-500 text-sm mb-6 max-w-sm mx-auto">{t("cart.emptyHint")}</p>
            <Link
              href={`/${locale}/shop`}
              className="inline-block rounded-full bg-brand-red text-white hover:bg-brand-redDark px-8 py-3 font-semibold hover:bg-brand-greenDeep transition"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            {/* Items list */}
            <div className="rounded-2xl bg-white border border-brand-gold/20 overflow-hidden">
              <ul>
                {cart.items.map((item) => {
                  const name = locale === "fa" ? item.nameFa : item.nameEn;
                  return (
                    <li
                      key={`${item.productId}-${formatVariantLabel(item.productId, item.variantLabel, locale)}`}
                      className="flex gap-4 p-4 sm:p-5 border-b border-brand-gold/10 last:border-0"
                    >
                      <Link
                        href={`/${locale}/product/${item.slug}`}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-brand-creamDark pattern-bg shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/${locale}/product/${item.slug}`}
                          className="font-medium text-ink-900 hover:text-brand-green line-clamp-2"
                        >
                          {name}
                        </Link>
                        <p className="mt-1 text-xs text-ink-500">{formatVariantLabel(item.productId, item.variantLabel, locale)}</p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center rounded-full border border-brand-gold/30">
                            <button
                              onClick={() =>
                                cart.updateQty(item.productId, item.variantLabel, item.quantity - 1)
                              }
                              className="w-8 h-8 grid place-items-center text-brand-green hover:bg-brand-creamDark rounded-l-full"
                              aria-label="-"
                            >
                              −
                            </button>
                            <span className="w-9 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                cart.updateQty(item.productId, item.variantLabel, item.quantity + 1)
                              }
                              className="w-8 h-8 grid place-items-center text-brand-green hover:bg-brand-creamDark rounded-r-full"
                              aria-label="+"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-sm font-bold text-brand-red">
                            {formatToman(item.priceToman * item.quantity, locale, t("product.toman"))}
                          </div>

                          <button
                            onClick={() => cart.remove(item.productId, item.variantLabel)}
                            aria-label={t("cart.remove")}
                            className="text-ink-300 hover:text-brand-red p-1"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="text-xs text-brand-green underline ms-1"
                            onClick={() => {
                              addSaved({
                                productId: item.productId,
                                slug: item.slug,
                                variantLabel: item.variantLabel,
                                priceToman: item.priceToman,
                                nameFa: item.nameFa,
                                nameEn: item.nameEn,
                                image: item.image,
                              });
                              cart.remove(item.productId, item.variantLabel);
                            }}
                          >
                            {locale === "fa" ? "ذخیره برای بعد" : "Save for later"}
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24 h-fit rounded-2xl bg-white border border-brand-gold/20 p-6 space-y-4">
              <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
                {t("cart.summary")}
              </h2>

              <FreeShippingBar
                subtotal={cart.subtotal}
                locale={locale}
                tomanLabel={t("product.toman")}
                freeLabel={locale === "fa" ? "ارسال رایگان برای این سفارش" : "Free shipping on this order"}
                remainingLabel={(amt) =>
                  locale === "fa"
                    ? `${amt} تا ارسال رایگان`
                    : `${amt} until free shipping`
                }
              />

              <div className="flex justify-between text-sm">
                <span className="text-ink-500">{t("cart.subtotal")}</span>
                <span className="font-medium text-ink-900">
                  {formatToman(cart.subtotal, locale, t("product.toman"))}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink-500">{t("cart.shipping")}</span>
                <span className="text-ink-500">{t("cart.shippingCalculated")}</span>
              </div>

              <div className="pt-3 border-t border-brand-gold/15 flex justify-between">
                <span className="font-semibold text-brand-green">{t("cart.total")}</span>
                <span className="font-bold text-brand-red text-lg">
                  {formatToman(cart.subtotal, locale, t("product.toman"))}
                </span>
              </div>

              <Link
                href={`/${locale}/checkout`}
                className="block w-full text-center rounded-full bg-brand-red text-white hover:bg-brand-redDark py-3.5 font-semibold hover:bg-brand-greenDeep transition mt-2"
              >
                {t("cart.checkout")}
              </Link>
              <Link
                href={`/${locale}/shop`}
                className="block w-full text-center rounded-full border border-brand-green text-brand-green py-3 font-medium hover:bg-brand-green hover:text-white transition"
              >
                {t("cart.continueShopping")}
              </Link>
            </aside>
          </div>
        )}
        <p className="mt-6 text-sm text-ink-500 text-center lg:text-start">
          {estimateDeliveryLabel(locale)}
        </p>
        <SavedForLater locale={locale} />
      </Container>
    </div>
  );
}
