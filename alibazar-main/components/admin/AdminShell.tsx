"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Locale } from "@/lib/types";
import { useEffect } from "react";

const links = (locale: Locale) => [
  { href: `/${locale}/admin`, labelFa: "داشبورد", labelEn: "Dashboard" },
  { href: `/${locale}/admin/products`, labelFa: "محصولات", labelEn: "Products" },
  { href: `/${locale}/admin/orders`, labelFa: "سفارش‌ها", labelEn: "Orders" },
  { href: `/${locale}/admin/customers`, labelFa: "مشتریان", labelEn: "Customers" },
  { href: `/${locale}/admin/discounts`, labelFa: "تخفیف‌ها", labelEn: "Discounts" },
  { href: `/${locale}/admin/categories`, labelFa: "دسته‌ها", labelEn: "Categories" },
  { href: `/${locale}/admin/journal`, labelFa: "مجله", labelEn: "Journal" },
  { href: `/${locale}/admin/reviews`, labelFa: "نظرات", labelEn: "Reviews" },
  { href: `/${locale}/admin/wholesale`, labelFa: "عمده", labelEn: "Wholesale" },
  { href: `/${locale}/admin/media`, labelFa: "رسانه", labelEn: "Media" },
  { href: `/${locale}/admin/settings`, labelFa: "تنظیمات", labelEn: "Settings" },
  { href: `/${locale}/admin/password`, labelFa: "رمز عبور", labelEn: "Password" },
];

export function AdminShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const { user, ready, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!ready) return;
    if (!user || user.role !== "admin") {
      router.replace(`/${locale}/admin/login`);
    }
  }, [ready, user, locale, router]);

  if (!ready || !user || user.role !== "admin") {
    return (
      <div className="min-h-[40vh] grid place-items-center text-ink-500 text-sm">
        {locale === "fa" ? "در حال بررسی دسترسی…" : "Checking access…"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-green text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="font-semibold">
            {locale === "fa" ? "پنل مدیریت علی‌بازار" : "AliBazar Admin"}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-white/70">{user.name}</span>
            <Link href={`/${locale}`} className="underline text-brand-goldText">
              {locale === "fa" ? "مشاهده فروشگاه" : "View store"}
            </Link>
            <button
              type="button"
              onClick={() => {
                signOut();
                router.push(`/${locale}/admin/login`);
              }}
              className="underline"
            >
              {locale === "fa" ? "خروج" : "Sign out"}
            </button>
          </div>
        </div>
        <nav className="max-w-6xl mx-auto px-4 pb-3 flex gap-1 overflow-x-auto">
          {links(locale).map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`shrink-0 px-3 py-2 rounded-full text-sm min-h-[40px] inline-flex items-center ${
                  active
                    ? "bg-brand-gold text-brand-green font-semibold"
                    : "bg-white/10 hover:bg-white/15"
                }`}
              >
                {locale === "fa" ? l.labelFa : l.labelEn}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">{children}</div>
    </div>
  );
}
