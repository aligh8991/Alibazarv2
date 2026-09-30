"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart/CartProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/formatVariant";
import { provinces, shippingMethods } from "@/lib/orders/shipping";
import { generateOrderId, saveOrder } from "@/lib/orders/storage";
import { products } from "@/data/products";
import type { Order } from "@/lib/orders/types";
import type { Locale, Product, ProductVariant } from "@/lib/types";

interface ResolvedItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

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

  const shipping = shippingMethods.find((m) => m.id === shippingMethodId)!;
  const total = cart.subtotal + shipping.costToman;

  const resolved: ResolvedItem[] = cart.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.label === item.variantLabel);
      if (!variant) return null;
      return { product, variant, quantity: item.quantity };
    })
    .filter((x): x is ResolvedItem => x !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) return;
    setSubmitting(true);

    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      items: resolved.map(({ product, variant, quantity }) => ({
        productId: product.id,
        slug: product.slug,
        variantLabel: variant.label,
        priceToman: variant.priceToman,
        quantity,
        nameFa: product.nameFa,
        nameEn: product.nameEn,
      })),
      address: { fullName, phone, province, city, address, postalCode, notes },
      shippingMethod: shipping.id,
      shippingCost: shipping.costToman,
      subtotal: cart.subtotal,
      total,
      locale,
      status: "placed",
      paymentMethod: "online",
      paidAt: new Date().toISOString(),
    };

    saveOrder(order);
    router.push(`/${locale}/order/${order.id}`);
  };

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-ink-500 mb-6">{t("cart.empty")}</p>
        <Link
          href={`/${locale}/shop`}
          className="inline-block rounded-full bg-brand-red text-white px-8 py-3 font-semibold hover:bg-brand-redDark transition"
        >
          {t("cart.continueShopping")}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-8">
      <div className="space-y-6">
        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.address")}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.fullName")} required>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-base"
              />
            </Field>
            <Field label={t("checkout.phone")} required>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09XXXXXXXXX"
                pattern="09[0-9]{9}"
                title="Iranian mobile: 09XXXXXXXXX (11 digits)"
                className="input-base"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.province")} required>
              <select
                required
                value={province}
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
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input-base"
              />
            </Field>
          </div>

          <Field label={t("checkout.addressLine")} required>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-base resize-y"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t("checkout.postalCode")} required>
              <input
                type="text"
                required
                dir="ltr"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="XXXXXXXXXX"
                pattern="[0-9]{10}"
                title="10-digit postal code"
                className="input-base"
              />
            </Field>
            <Field label={t("checkout.notes")}>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-base"
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-3">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.shippingMethod")}
          </h2>
          {shippingMethods.map((m) => (
            <label
              key={m.id}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition
                ${
                  shippingMethodId === m.id
                    ? "border-brand-green bg-brand-green/5"
                    : "border-brand-gold/30 hover:border-brand-gold/60"
                }`}
            >
              <input
                type="radio"
                name="shipping"
                value={m.id}
                checked={shippingMethodId === m.id}
                onChange={() => setShippingMethodId(m.id)}
                className="accent-brand-green w-4 h-4"
              />
              <div className="flex-1">
                <div className="font-semibold text-brand-green text-sm">
                  {locale === "fa" ? m.nameFa : m.nameEn}
                </div>
                <div className="text-xs text-ink-500 mt-0.5">
                  {locale === "fa" ? m.descFa : m.descEn} ·{" "}
                  {locale === "fa" ? m.etaFa : m.etaEn}
                </div>
              </div>
              <div className="font-bold text-brand-red text-sm whitespace-nowrap">
                {formatToman(m.costToman, locale, t("product.toman"))}
              </div>
            </label>
          ))}
        </section>

        <section className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-3">
          <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
            {t("checkout.payment")}
          </h2>
          <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-brand-green bg-brand-green/5">
            <input
              type="radio"
              name="payment"
              checked
              readOnly
              className="accent-brand-green w-4 h-4"
            />
            <div className="flex-1">
              <div className="font-semibold text-brand-green text-sm">
                {t("checkout.onlinePayment")}
              </div>
              <div className="text-xs text-ink-500 mt-0.5">
                {t("checkout.onlinePaymentDesc")}
              </div>
            </div>
          </label>
          <p className="text-xs text-ink-500 px-1">{t("checkout.noCod")}</p>
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 h-fit rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4">
        <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
          {t("cart.summary")}
        </h2>

        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {resolved.map(({ product, variant, quantity }) => (
            <li
              key={`${product.id}-${variant.label}`}
              className="flex justify-between gap-3 text-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="text-ink-900 line-clamp-2">
                  {locale === "fa" ? product.nameFa : product.nameEn}
                </div>
                <div className="text-xs text-ink-500 mt-0.5">
                  {t("cart.size")}: {formatVariantLabel(variant.label, locale)} × {quantity}
                </div>
              </div>
              <div className="font-medium text-ink-900 whitespace-nowrap">
                {formatToman(
                  variant.priceToman * quantity,
                  locale,
                  t("product.toman")
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="pt-3 border-t border-brand-gold/15 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">{t("cart.subtotal")}</span>
            <span className="font-medium">
              {formatToman(cart.subtotal, locale, t("product.toman"))}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">{t("cart.shipping")}</span>
            <span className="font-medium">
              {formatToman(shipping.costToman, locale, t("product.toman"))}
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
          className="block w-full text-center rounded-full bg-brand-red text-white py-3.5 font-semibold hover:bg-brand-redDark transition disabled:opacity-60"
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
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-brand-green mb-2">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
    </div>
  );
}