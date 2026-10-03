"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "@/components/i18n/LanguageProvider";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Locale } from "@/lib/types";

export function AccountTabs({ locale }: { locale: Locale }) {
  const t = useT();
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const router = useRouter();

  const tabs = [
    { href: `/${locale}/account`, label: t("account.orders") || (locale === "fa" ? "سفارش‌ها" : "Orders") },
    { href: `/${locale}/account/addresses`, label: t("account.addresses") || (locale === "fa" ? "آدرس‌ها" : "Addresses") },
    { href: `/${locale}/account/wishlist`, label: t("account.wishlist") || (locale === "fa" ? "علاقه‌مندی" : "Wishlist") },
    { href: `/${locale}/account/profile`, label: locale === "fa" ? "پروفایل" : "Profile" },
  ];

  return (
    <div className="mb-8 pb-4 border-b border-brand-gold/20">
      {user && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p className="text-sm text-ink-700">
            {locale === "fa" ? "سلام،" : "Hello,"}{" "}
            <strong className="text-brand-green">{user.name}</strong>
          </p>
          <button
            type="button"
            className="text-xs text-brand-red underline min-h-[36px]"
            onClick={() => {
              signOut();
              router.push(`/${locale}/account/login`);
            }}
          >
            {locale === "fa" ? "خروج" : "Sign out"}
          </button>
        </div>
      )}
      <nav className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition min-h-[40px] inline-flex items-center
              ${
                active
                  ? "bg-brand-green text-brand-goldText"
                  : "text-brand-green hover:bg-brand-creamDark"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
