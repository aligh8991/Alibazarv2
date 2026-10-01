"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAllOrders, updateOrderStatus } from "@/lib/orders/storage";
import { formatToman } from "@/lib/format";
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

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "سفارش‌ها" : "Orders"}
      </h1>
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
                  {o.address.fullName} · {o.address.phone}
                </div>
                <div className="text-sm font-semibold text-brand-red mt-1">
                  {formatToman(o.total, locale, locale === "fa" ? "تومان" : "Toman")}
                </div>
              </div>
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
                    {s}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
