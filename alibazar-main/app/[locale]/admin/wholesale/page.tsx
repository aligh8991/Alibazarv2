"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteLead,
  getLeads,
  setLeadStatus,
  type WholesaleLead,
} from "@/lib/admin/wholesale-leads";
import type { Locale } from "@/lib/types";

export default function AdminWholesalePage() {
  const locale = useParams<{ locale: Locale }>().locale;
  const [list, setList] = useState<WholesaleLead[]>([]);
  const refresh = () => setList(getLeads());
  useEffect(() => refresh(), []);

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "درخواست‌های عمده" : "Wholesale leads"}
      </h1>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">
          {locale === "fa"
            ? "هنوز درخواستی ثبت نشده. فرم عمده‌فروشی بعداً به اینجا وصل می‌شود."
            : "No leads yet. Wholesale form will post here."}
        </p>
      ) : (
        <ul className="space-y-2">
          {list.map((l) => (
            <li
              key={l.id}
              className="rounded-xl bg-white border border-brand-gold/20 p-4 flex flex-wrap justify-between gap-2"
            >
              <div>
                <div className="font-medium">{l.name}</div>
                <div className="text-xs text-ink-500" dir="ltr">
                  {l.phone}
                </div>
                {l.message && <p className="text-sm mt-1">{l.message}</p>}
              </div>
              <div className="flex gap-2 items-center">
                <select
                  className="input-base min-h-[40px] text-xs"
                  value={l.status}
                  onChange={(e) => {
                    setLeadStatus(l.id, e.target.value as WholesaleLead["status"]);
                    refresh();
                  }}
                >
                  <option value="new">{locale === "fa" ? "جدید" : "New"}</option>
                  <option value="contacted">
                    {locale === "fa" ? "تماس گرفته" : "Contacted"}
                  </option>
                  <option value="closed">{locale === "fa" ? "بسته" : "Closed"}</option>
                </select>
                <button
                  type="button"
                  className="text-xs text-brand-red underline"
                  onClick={() => {
                    deleteLead(l.id);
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
