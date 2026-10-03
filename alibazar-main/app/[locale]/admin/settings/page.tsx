"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSettings, saveSettings, type AdminSettings } from "@/lib/admin/settings-store";
import type { Locale } from "@/lib/types";

export default function AdminSettingsPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [s, setS] = useState<AdminSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setS(getSettings());
  }, []);

  if (!s) return null;

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "تنظیمات سایت" : "Site settings"}
      </h1>
      <div className="max-w-lg space-y-4 rounded-2xl bg-white border border-brand-gold/20 p-5">
        {(
          [
            ["announcementFa", "متن نوار اعلام (FA)"],
            ["announcementEn", "Announcement (EN)"],
            ["deliverToFa", "ارسال به (FA)"],
            ["deliverToEn", "Deliver to (EN)"],
            ["whatsapp", "WhatsApp number"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="block text-xs font-medium text-brand-green space-y-1">
            <span>{label}</span>
            <input
              className="input-base min-h-[44px]"
              value={s[key]}
              onChange={(e) => setS({ ...s, [key]: e.target.value })}
            />
          </label>
        ))}
        <label className="block text-xs font-medium text-brand-green space-y-1">
          <span>{locale === "fa" ? "آستانه ارسال رایگان (تومان)" : "Free shipping threshold"}</span>
          <input
            type="number"
            className="input-base min-h-[44px]"
            value={s.freeShippingThreshold}
            onChange={(e) => setS({ ...s, freeShippingThreshold: +e.target.value })}
          />
        </label>
        <button
          type="button"
          className="w-full min-h-[48px] rounded-full bg-brand-red text-white font-semibold"
          onClick={() => {
            saveSettings(s);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
        >
          {saved
            ? locale === "fa"
              ? "ذخیره شد"
              : "Saved"
            : locale === "fa"
              ? "ذخیره تنظیمات"
              : "Save settings"}
        </button>
      </div>
    </AdminShell>
  );
}
