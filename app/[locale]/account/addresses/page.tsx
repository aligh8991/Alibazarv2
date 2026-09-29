"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountTabs } from "@/components/account/AccountTabs";
import { useT } from "@/components/i18n/LanguageProvider";
import { provinces } from "@/lib/orders/shipping";
import {
  getSavedAddresses,
  removeAddress,
  saveAddress,
  type SavedAddress,
} from "@/lib/account/addresses";
import type { Locale } from "@/lib/types";

export default function AddressesPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();

  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [label, setLabel] = useState("");

  useEffect(() => {
    setAddresses(getSavedAddresses());
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAddress({ fullName, phone, province, city, address, postalCode, label });
    setAddresses(getSavedAddresses());
    setShowForm(false);
    setFullName("");
    setPhone("");
    setProvince("");
    setCity("");
    setAddress("");
    setPostalCode("");
    setLabel("");
  };

  const remove = (id: string) => {
    removeAddress(id);
    setAddresses(getSavedAddresses());
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/account/addresses`, label: t("account.addresses") }]}
        />
        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("account.addresses")}
        </h1>
        <AccountTabs locale={locale} />

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-green text-white text-sm font-semibold hover:bg-brand-greenSoft transition"
          >
            + {t("account.addNew")}
          </button>
        )}

        {showForm && (
          <form
            onSubmit={submit}
            className="rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6 space-y-4 mb-6"
          >
            <h2 className="display text-lg text-brand-green pb-3 border-b border-brand-gold/15">
              {t("account.addNew")}
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("account.label")}
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder={t("account.labelHint")}
                  className="input-base"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("checkout.fullName")} <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-base"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("checkout.phone")} <span className="text-brand-red">*</span>
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-base"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("checkout.province")} <span className="text-brand-red">*</span>
                </label>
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
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("checkout.city")} <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="input-base"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brand-green mb-2">
                  {t("checkout.postalCode")} <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  dir="ltr"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="input-base"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-green mb-2">
                {t("checkout.addressLine")} <span className="text-brand-red">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="input-base resize-y"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-brand-green text-brand-cream hover:bg-brand-greenDeep font-semibold hover:bg-brand-greenDeep transition"
              >
                {t("account.save")}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 rounded-full border border-brand-green text-brand-green font-medium hover:bg-brand-creamDark transition"
              >
                {t("account.cancel")}
              </button>
            </div>
          </form>
        )}

        {addresses.length === 0 ? (
          <p className="text-center text-ink-500 py-16">{t("account.noAddresses")}</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {addresses.map((a) => (
              <li key={a.id} className="rounded-2xl bg-white border border-brand-gold/20 p-5">
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    {a.label && (
                      <span className="inline-block mb-2 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-brand-gold/20 text-brand-green">
                        {a.label}
                      </span>
                    )}
                    <div className="font-medium text-ink-900">{a.fullName}</div>
                    <div className="text-sm text-ink-700 leading-6 mt-1">
                      {a.address}
                      <br />
                      {a.city} — {a.province}
                      <br />
                      <span dir="ltr">{a.phone}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => remove(a.id)}
                    aria-label={t("cart.remove")}
                    className="p-1 text-ink-300 hover:text-brand-red"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </div>
  );
}