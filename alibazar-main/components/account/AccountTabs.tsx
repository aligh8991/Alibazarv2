"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

export function AccountTabs({ locale }: { locale: Locale }) {
  const t = useT();
  const pathname = usePathname();

  const tabs = [
    { href: `/${locale}/account`, label: t("account.orders") },
    { href: `/${locale}/account/addresses`, label: t("account.addresses") },
    { href: `/${locale}/account/wishlist`, label: t("account.wishlist") },
  ];

  return (
    <nav className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-brand-gold/20">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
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
  );
}