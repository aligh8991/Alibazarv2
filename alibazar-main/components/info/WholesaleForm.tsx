"use client";
import { useState } from "react";
import { useT } from "@/components/i18n/LanguageProvider";
import { addLead } from "@/lib/admin/wholesale-leads";

export function WholesaleForm() {
  const t = useT();
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name,
      phone,
      company,
      message: [category && `category:${category}`, monthlyVolume && `volume:${monthlyVolume}`, message]
        .filter(Boolean)
        .join(" | "),
    });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl bg-brand-green/5 border border-brand-green/25 p-8 text-center">
        <div className="mx-auto w-14 h-14 grid place-items-center rounded-full bg-brand-green text-brand-goldText mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-brand-green font-medium text-lg">{t("wholesalePage.successTitle")}</p>
        <p className="mt-2 text-sm text-ink-500 leading-6">{t("wholesalePage.successMsg")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.companyLabel")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="input-base"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.nameLabel")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-base"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.phoneLabel")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09XXXXXXXXX"
            className="input-base"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.emailLabel")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-base"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.categoryLabel")}
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-base"
          >
            <option value="">{t("wholesalePage.categoryPlaceholder")}</option>
            <option value="saffron">{t("wholesalePage.catSaffron")}</option>
            <option value="nuts">{t("wholesalePage.catNuts")}</option>
            <option value="dates">{t("wholesalePage.catDates")}</option>
            <option value="sweets">{t("wholesalePage.catSweets")}</option>
            <option value="carpets">{t("wholesalePage.catCarpets")}</option>
            <option value="mixed">{t("wholesalePage.catMixed")}</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("wholesalePage.volumeLabel")}
          </label>
          <select
            value={monthlyVolume}
            onChange={(e) => setMonthlyVolume(e.target.value)}
            className="input-base"
          >
            <option value="">{t("wholesalePage.volumePlaceholder")}</option>
            <option value="under5">1 – 5 kg</option>
            <option value="5to20">5 – 20 kg</option>
            <option value="20to100">20 – 100 kg</option>
            <option value="over100">+100 kg</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("wholesalePage.messageLabel")}
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input-base resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-red text-white hover:bg-brand-redDark font-semibold hover:bg-brand-greenDeep transition"
      >
        {t("wholesalePage.submit")}
      </button>
    </form>
  );
}