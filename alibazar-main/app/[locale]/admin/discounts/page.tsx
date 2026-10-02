"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteDiscount,
  getDiscounts,
  upsertDiscount,
  type Discount,
} from "@/lib/admin/discounts";
import type { Locale } from "@/lib/types";

export default function AdminDiscountsPage() {
  const locale = useParams<{ locale: Locale }>().locale;
  const [list, setList] = useState<Discount[]>([]);
  const refresh = () => setList(getDiscounts());
  useEffect(() => refresh(), []);

  return (
    <AdminShell locale={locale}>
      <div className="flex flex-wrap justify-between gap-3 mb-6">
        <h1 className="display text-3xl text-brand-green">
          {locale === "fa" ? "کدهای تخفیف" : "Discount codes"}
        </h1>
        <button
          type="button"
          className="min-h-[44px] px-5 rounded-full bg-brand-red text-white text-sm font-semibold"
          onClick={() => {
            upsertDiscount({
              id: crypto.randomUUID(),
              code: "NEW" + Math.floor(Math.random() * 1000),
              type: "percent",
              value: 10,
              active: true,
            });
            refresh();
          }}
        >
          {locale === "fa" ? "کد جدید" : "New code"}
        </button>
      </div>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">
          {locale === "fa" ? "کدی تعریف نشده." : "No codes yet."}
        </p>
      ) : (
        <ul className="space-y-2">
          {list.map((d) => (
            <li
              key={d.id}
              className="rounded-xl bg-white border border-brand-gold/20 p-4 flex flex-wrap gap-3 items-center justify-between"
            >
              <div>
                <div className="font-mono font-semibold text-brand-green">{d.code}</div>
                <div className="text-xs text-ink-500">
                  {d.type === "percent"
                    ? locale === "fa"
                      ? `${d.value}٪`
                      : `${d.value}%`
                    : locale === "fa"
                      ? `${d.value.toLocaleString("fa-IR")} تومان`
                      : `${d.value} Toman`}
                  {d.active
                    ? locale === "fa"
                      ? " · فعال"
                      : " · active"
                    : locale === "fa"
                      ? " · غیرفعال"
                      : " · off"}
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  className="underline text-brand-green"
                  onClick={() => {
                    upsertDiscount({ ...d, active: !d.active });
                    refresh();
                  }}
                >
                  {d.active
                    ? locale === "fa"
                      ? "غیرفعال"
                      : "Disable"
                    : locale === "fa"
                      ? "فعال"
                      : "Enable"}
                </button>
                <button
                  type="button"
                  className="underline text-brand-red"
                  onClick={() => {
                    deleteDiscount(d.id);
                    refresh();
                  }}
                >
                  {locale === "fa" ? "حذف" : "Delete"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
