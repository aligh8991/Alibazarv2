"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart/CartProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/products";
import { provinces, shippingMethods } from "@/lib/orders/shipping";
import { generateOrderId, saveOrder } from "@/lib/orders/storage";
import type { Order } from "@/lib/orders/types";
import type { Locale } from "@/lib/types";
import { isValidIranMobile, isValidIranPostal, normalizeMobile, normalizePostal } from "@/lib/normalize";
import { FreeShippingBar } from "@/components/ui/FreeShippingBar";
import { qualifiesForFreeShipping, shippingCostFor } from "@/lib/orders/shipping";
import { getDiscounts, type Discount } from "@/lib/admin/discounts";

export function CheckoutForm({ locale }: { locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");
  const [shippingMethodId, setShippingMethodId] = useState(shippingMethods[0].id);
  const [submitting, setSubmitting] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<Discount | null>(null);
  const [promoMsg, setPromoMsg] = useState("");

  const shipping = shippingMethods.find((m) => m.id === shippingMethodId)!;
  const shipCost = shippingCostFor(shippingMethodId, cart.subtotal);
  const discountAmount = (() => {
    if (!appliedDiscount) return 0;
    if (appliedDiscount.minOrder && cart.subtotal < appliedDiscount.minOrder) return 0;
    if (appliedDiscount.type === "percent") {
      return Math.min(
        cart.subtotal,
        Math.round((cart.subtotal * appliedDiscount.value) / 100)
      );
    }
    return Math.min(cart.subtotal, appliedDiscount.value);
  })();
  const total = Math.max(0, cart.subtotal - discountAmount + shipCost);
  const [errors, setErrors] = useState<{ phone?: string; postal?: string }>({});

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMsg(locale === "fa" ? "کد را وارد کنید" : "Enter a code");
      return;
    }
    const found = getDiscounts().find(
      (d) => d.active && d.code.toUpperCase() === code
    );
    if (!found) {
      setAppliedDiscount(null);
      setPromoMsg(locale === "fa" ? "کد نامعتبر است" : "Invalid code");
      return;
    }
    if (found.minOrder && cart.subtotal < found.minOrder) {
      setAppliedDiscount(null);
      setPromoMsg(
        locale === "fa"
          ? `حداقل سفارش برای این کد ${found.minOrder.toLocaleString("fa-IR")} تومان است`
          : `Minimum order ${found.minOrder}`
      );
      return;
    }
    setAppliedDiscount(found);
    setPromoMsg(locale === "fa" ? "کد اعمال شد" : "Code applied");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) return;
    const nextErr: { phone?: string; postal?: string } = {};
    if (!isValidIranMobile(phone)) {
      nextErr.phone = locale === "fa" ? "شماره موبایل معتبر نیست (09xxxxxxxxx)" : "Invalid mobile (09xxxxxxxxx)";
    }
    if (postalCode && !isValidIranPostal(postalCode)) {
      nextErr.postal = locale === "fa" ? "کد پستی ۱۰ رقم باشد" : "Postal code must be 10 digits";
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length) return;
    setSubmitting(true);

    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      items: cart.items.map((i) => ({
        productId: i.productId,
        slug: i.slug,
        variantLabel: i.variantLabel,
        priceToman: i.priceToman,
        quantity: i.quantity,
        nameFa: i.nameFa,
        nameEn: i.nameEn,
      })),
      address: { fullName, phone, province, city, address, postalCode, notes },
      shippingMethod: shipping.id,
      shippingCost: shipCost,
      subtotal: cart.subtotal,
      total,
      locale,
      status: "placed",
      paymentMethod: "online",
      paidAt: new Date().toISOString(),
    };

    // 1. Save the order
    saveOrder(order);

    // 2. Navigate FIRST — cart stays intact during transition
    router.push(`/${locale}/order/${order.id}`);
  };

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-ink-500 mb-6">{t("cart.empty")}</p>
        <Link
          href={`/${locale}/shop`}
          className="inline-block rounded-full bg-brand-red text-white hover:bg-brand-redDark px-8 py-3 font-semibold hover:bg-brand-greenDeep transition"
        >
          {t("cart.continueShopping")}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-8">
      <div className="space-y-6">
        {/* Address */}
        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.address")}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.fullName")} required>
              <input
                type="text" required value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-base"
              />
            </Field>
            <Field label={t("checkout.phone")} required>
              <input
                type="tel" required dir="ltr" value={phone}
                onChange={(e) => setPhone(normalizeMobile(e.target.value))} onBlur={() => setPhone((p) => normalizeMobile(p))}
                placeholder="09XXXXXXXXX"
                className="input-base"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.province")} required>
              <select
                required value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="input-base"
              >
                <option value="">{t("checkout.selectProvince")}</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {locale === "fa" ? p.nameFa : p.nameEn}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("checkout.city")} required>
              <input
                type="text" required value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input-base"
              />
            </Field>
          </div>

          <Field label={t("checkout.addressLine")} required>
            <textarea
              required rows={3} value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-base resize-y"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.postalCode")} required>
              <input
                type="text" required dir="ltr" value={postalCode}
                onChange={(e) => setPostalCode(normalizePostal(e.target.value))} onBlur={() => setPostalCode((p) => normalizePostal(p))}
                placeholder="XXXXXXXXXX"
                className="input-base"
              />
            </Field>
            <Field label={t("checkout.notes")}>
              <input
                type="text" value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-base"
              />
            </Field>
          </div>
        </section>

        {/* Shipping */}
        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-3">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.shippingMethod")}
          </h2>
          {shippingMethods.map((m) => (
            <label
              key={m.id}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition
                ${shippingMethodId === m.id
                  ? "border-brand-green bg-brand-green/5"
                  : "border-brand-gold/30 hover:border-brand-gold/60"}`}
            >
              <input
                type="radio" name="shipping" value={m.id}
                checked={shippingMethodId === m.id}
                onChange={() => setShippingMethodId(m.id)}
                className="accent-brand-green w-4 h-4"
              />
              <div className="flex-1">
                <div className="font-semibold text-brand-green text-sm">
                  {locale === "fa" ? m.nameFa : m.nameEn}
                </div>
                <div className="text-xs text-ink-500 mt-0.5">
                  {locale === "fa" ? m.descFa : m.descEn} · {locale === "fa" ? m.etaFa : m.etaEn}
                </div>
              </div>
              <div className="font-bold text-brand-red text-sm whitespace-nowrap">
                {formatToman(m.costToman, locale, t("product.toman"))}
              </div>
            </label>
          ))}
        </section>

        {/* Payment */}
        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-3">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.payment")}
          </h2>
          <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-brand-green bg-brand-green/5">
            <input type="radio" name="payment" checked readOnly className="accent-brand-green w-4 h-4" />
            <div className="flex-1">
              <div className="font-semibold text-brand-green text-sm">
                {t("checkout.onlinePayment")}
              </div>
              <div className="text-xs text-ink-500 mt-0.5">
                {t("checkout.onlinePaymentDesc")}
              </div>
            </div>
          </label>
          <p className="text-xs text-ink-500 px-1">
            {t("checkout.noCod")}
          </p>
        </section>
      </div>

      {/* Order summary */}
      <aside className="lg:sticky lg:top-24 h-fit rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4">
        <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
          {t("cart.summary")}
        </h2>

        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {cart.items.map((item) => (
            <li key={`${item.productId}-${item.variantLabel}`} className="flex justify-between gap-3 text-sm">
              <div className="min-w-0 flex-1">
                <div className="text-ink-900 line-clamp-2">
                  {locale === "fa" ? item.nameFa : item.nameEn}
                </div>
                <div className="text-xs text-ink-500 mt-0.5">
                  {formatVariantLabel(item.productId, item.variantLabel, locale)} × {item.quantity}
                </div>
              </div>
              <div className="font-medium text-ink-900 whitespace-nowrap">
                {formatToman(item.priceToman * item.quantity, locale, t("product.toman"))}
              </div>
            </li>
          ))}
        </ul>

        <div className="pt-3 border-t border-brand-gold/15 space-y-3">
          <div>
            <label className="block text-xs font-medium text-brand-green mb-1.5">
              {locale === "fa" ? "کد تخفیف" : "Promo code"}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={locale === "fa" ? "مثلاً SAVE10" : "e.g. SAVE10"}
                className="input-base min-h-[44px] flex-1 text-sm"
                dir="ltr"
              />
              <button
                type="button"
                onClick={applyPromo}
                className="shrink-0 min-h-[44px] px-4 rounded-full border border-brand-green text-brand-green text-sm font-medium"
              >
                {locale === "fa" ? "اعمال" : "Apply"}
              </button>
            </div>
            {promoMsg && (
              <p
                className={`mt-1.5 text-xs ${
                  appliedDiscount ? "text-brand-green" : "text-brand-red"
                }`}
              >
                {promoMsg}
              </p>
            )}
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">{t("cart.subtotal")}</span>
            <span className="font-medium">
              {formatToman(cart.subtotal, locale, t("product.toman"))}
            </span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-sm text-brand-green">
              <span>
                {locale === "fa" ? "تخفیف" : "Discount"}
                {appliedDiscount ? ` (${appliedDiscount.code})` : ""}
              </span>
              <span className="font-medium">
                −{formatToman(discountAmount, locale, t("product.toman"))}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">{t("cart.shipping")}</span>
            <span className="font-medium">
              {shipCost === 0
                ? locale === "fa"
                  ? "رایگان"
                  : "Free"
                : formatToman(shipCost, locale, t("product.toman"))}
            </span>
          </div>
          <div className="pt-2 border-t border-brand-gold/15 flex justify-between">
            <span className="font-semibold text-brand-green">{t("cart.total")}</span>
            <span className="font-bold text-brand-red text-lg">
              {formatToman(total, locale, t("product.toman"))}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="block w-full text-center rounded-full bg-brand-red text-white hover:bg-brand-redDark py-3.5 font-semibold hover:bg-brand-greenDeep transition disabled:opacity-60"
        >
          {submitting ? t("checkout.processing") : t("checkout.placeOrder")}
        </button>

        <p className="text-[11px] text-ink-500 text-center leading-5">
          {t("checkout.terms")}
        </p>
      </aside>
    </form>
  );
}

function Field({
  label, required, children,
}: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-brand-green mb-2">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
    </div>
  );
}