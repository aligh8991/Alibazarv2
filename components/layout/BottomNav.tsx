"use client";
import Link from "next/link";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

export function BottomNav({ locale }: { locale: Locale }) {
  const t = useT();
  const items = [
    { href: "/", label: t("nav.home") },
    { href: "/shop", label: t("nav.shop") },
    { href: "/cart", label: t("nav.cart") },
    { href: "/account", label: t("nav.account") },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-brand-gold/25 shadow-[0_-8px_24px_-12px_rgba(15,36,25,0.15)]">
      <ul className="grid grid-cols-4">
        {items.map(i => (
          <li key={i.href}>
            <Link href={`/${locale}${i.href}`}
              className="flex flex-col items-center gap-0.5 py-2.5 text-[10px] text-ink-700 hover:text-brand-green">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}