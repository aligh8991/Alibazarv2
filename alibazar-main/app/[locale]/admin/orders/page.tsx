"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteOrder, getAllOrders, updateOrderStatus } from "@/lib/orders/storage";
import { formatToman } from "@/lib/format";
import { orderStatusLabel } from "@/lib/admin/labels";
import type { Order } from "@/lib/orders/types";
import type { Locale } from "@/lib/types";

const STATUSES: Order["status"][] = ["placed", "confirmed", "shipped", "delivered"];

export default function AdminOrdersPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [orders, setOrders] = useState<Order[]>([]);

  const refresh = () => setOrders(getAllOrders());

  useEffect(() => {
    refresh();
  }, []);

  const exportCsv = () => {
    const rows = [
      ["id", "name", "phone", "total", "status", "city"].join(","),
      ...orders.map((o) =>
        [
          o.id,
          JSON.stringify(o.address.fullName),
          o.address.phone,
          o.total,
          o.status,
          JSON.stringify(o.address.city),
        ].join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alibazar-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell locale={locale}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="display text-3xl text-brand-green">
          {locale === "fa" ? "سفارش‌ها" : "Orders"}
        </h1>
        {orders.length > 0 && (
          <button
            type="button"
            onClick={exportCsv}
            className="min-h-[44px] px-4 rounded-full border border-brand-green text-brand-green text-sm"
          >
            {locale === "fa" ? "خروجی CSV" : "Export CSV"}
          </button>
        )}
      </div>
      {orders.length === 0 ? (
        <p className="text-ink-500 text-sm">
          {locale === "fa" ? "هنوز سفارشی ثبت نشده." : "No orders yet."}
        </p>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li
              key={o.id}
              className="rounded-2xl bg-white border border-brand-gold/20 p-4 flex flex-wrap gap-3 items-center justify-between"
            >
              <div>
                <div className="font-medium text-brand-green">{o.id}</div>
                <div className="text-xs text-ink-500">
                  {o.address.fullName} · <span dir="ltr">{o.address.phone}</span>
                </div>
                <div className="text-sm font-semibold text-brand-red mt-1">
                  {formatToman(o.total, locale, locale === "fa" ? "تومان" : "Toman")}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  className="input-base min-h-[44px] max-w-[160px]"
                  value={o.status}
                  onChange={(e) => {
                    updateOrderStatus(o.id, e.target.value);
                    refresh();
                  }}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {orderStatusLabel(s, locale)}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="min-h-[44px] px-3 text-xs text-brand-red underline"
                  onClick={() => {
                    if (
                      confirm(
                        locale === "fa"
                          ? "این سفارش حذف شود؟"
                          : "Delete this order?"
                      )
                    ) {
                      deleteOrder(o.id);
                      refresh();
                    }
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
