"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getCustomerUsers } from "@/lib/admin/customers";
import type { Locale } from "@/lib/types";

export default function AdminCustomersPage() {
  const locale = useParams<{ locale: Locale }>().locale;
  const [list, setList] = useState<ReturnType<typeof getCustomerUsers>>([]);
  useEffect(() => setList(getCustomerUsers()), []);

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "مشتریان" : "Customers"}
      </h1>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">
          {locale === "fa"
            ? "هنوز مشتری ثبت‌نام نکرده است."
            : "No registered customers yet."}
        </p>
      ) : (
        <ul className="rounded-2xl bg-white border border-brand-gold/20 divide-y divide-brand-gold/10">
          {list.map((u) => (
            <li key={u.id} className="p-4 flex flex-wrap justify-between gap-2">
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-xs text-ink-500" dir="ltr">
                  {u.phone}
                  {u.email ? ` · ${u.email}` : ""}
                </div>
              </div>
              <div className="text-xs text-ink-500">
                {new Date(u.createdAt).toLocaleDateString(
                  locale === "fa" ? "fa-IR" : "en-US"
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
