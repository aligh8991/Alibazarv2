"use client";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { categories } from "@/data/categories";
import type { Locale } from "@/lib/types";

export default function AdminCategoriesPage() {
  const locale = useParams<{ locale: Locale }>().locale;
  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-2">
        {locale === "fa" ? "دسته‌بندی‌ها" : "Categories"}
      </h1>
      <p className="text-sm text-ink-500 mb-6">
        {locale === "fa"
          ? "لیست فعلی از فایل داده خوانده می‌شود. ویرایش نام‌ها از بخش محصولات و کاتالوگ انجام می‌شود."
          : "Current list from catalog data. Rename via product catalog updates."}
      </p>
      <ul className="rounded-2xl bg-white border border-brand-gold/20 divide-y divide-brand-gold/10">
        {categories.map((c) => (
          <li key={c.slug} className="p-4 flex justify-between gap-2">
            <span className="font-medium">{locale === "fa" ? c.nameFa : c.nameEn}</span>
            <span className="text-xs text-ink-500 font-mono" dir="ltr">
              {c.slug}
            </span>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
