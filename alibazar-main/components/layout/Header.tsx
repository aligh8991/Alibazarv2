"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import { locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Header({ locale }: { locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  const link = (p: string) => `/${locale}${p}`;

  // Close language + menu on outside click / Escape
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/shop", label: t("nav.shop") },
    { href: "/gifts", label: t("nav.gifts") },
    { href: "/wholesale", label: t("nav.wholesale") },
    { href: "/journal", label: t("nav.journal") },
    { href: "/about", label: t("nav.about") },
    { href: "/compare", label: locale === "fa" ? "مقایسه" : "Compare" },
  ];

  const switchLocale = (next: Locale) => {
    if (next === locale) {
      setLangOpen(false);
      return;
    }
    const parts = pathname.split("/").filter(Boolean);
    parts[0] = next;
    router.push("/" + parts.join("/"));
    setLangOpen(false);
  };

  const langLabels: Record<Locale, string> = {
    fa: "فارسی",
    en: "English",
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-green text-white shadow-md">
      <div className="h-0.5 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

      {/* Row 1 — Amazon-style: logo | search | actions */}
      <Container className="flex items-center gap-2 sm:gap-3 h-14 sm:h-16">
        {/* Menu + Logo */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            className="lg:hidden p-2 min-w-[44px] min-h-[44px] grid place-items-center"
            aria-label={t("nav.menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>

          <Link href={link("")} className="display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
            {locale === "fa" ? (
              <>
                علی‌<span className="text-brand-gold">بازار</span>
              </>
            ) : (
              <>
                Ali<span className="text-brand-goldText">Bazar</span>
              </>
            )}
          </Link>
        </div>

        {/* Search — center, grows (Amazon placement) */}
        <div className="hidden sm:block flex-1 min-w-0 px-1">
          <HeaderSearch locale={locale} />
        </div>

        {/* Desktop nav links */}
        <nav className="hidden xl:flex items-center gap-4 shrink-0">
          {navItems.map((i) => (
            <Link
              key={i.href + i.label}
              href={link(i.href)}
              className="text-sm text-white/90 hover:text-brand-goldText transition whitespace-nowrap"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 ms-auto">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-label={t("nav.menu")}
              className="p-2 min-w-[44px] min-h-[44px] grid place-items-center hover:text-brand-goldText transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </button>
            {langOpen && (
              <div className="absolute end-0 top-full mt-2 w-32 rounded-xl bg-white text-brand-green shadow-cardHover border border-brand-gold/20 overflow-hidden z-50">
                {locales.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => switchLocale(l)}
                    className={`w-full text-start px-4 py-2.5 text-sm transition min-h-[44px] ${
                      l === locale
                        ? "bg-brand-green text-brand-goldText font-semibold"
                        : "hover:bg-brand-creamDark"
                    }`}
                  >
                    {langLabels[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href={link("/account")}
            aria-label={t("nav.account")}
            className="p-2 min-w-[44px] min-h-[44px] grid place-items-center hover:text-brand-goldText transition"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={cart.openCart}
            aria-label={t("nav.cart")}
            className="relative p-2 min-w-[44px] min-h-[44px] grid place-items-center hover:text-brand-goldText transition"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M6 6L5 3H2" strokeLinecap="round" />
            </svg>
            {cart.count > 0 && (
              <span className="absolute top-1 end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-gold text-brand-green text-[10px] font-bold grid place-items-center">
                {cart.count}
              </span>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile search row */}
      <div className="sm:hidden px-3 pb-3">
        <HeaderSearch locale={locale} />
      </div>

      {/* Deliver-to strip (Amazon-style, under search) */}
      <div className="border-t border-white/10 bg-brand-greenDeep/80">
        <Container className="flex items-center gap-2 h-9 text-xs text-white/85">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>
            {locale === "fa" ? "ارسال به: ایران — سراسر کشور" : "Deliver to: Iran — nationwide"}
          </span>
        </Container>
      </div>

      {/* Mobile menu + outside backdrop */}
      {menuOpen && (
        <>
          <button
            type="button"
            className="lg:hidden fixed inset-0 top-[calc(3.5rem+2.75rem+2.25rem)] z-30 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            ref={menuRef}
            className="lg:hidden relative z-40 border-t border-white/10 bg-brand-green"
          >
            <Container className="py-3 flex flex-col gap-1">
              {navItems.map((i) => (
                <Link
                  key={i.href + i.label}
                  href={link(i.href)}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-2 rounded-lg text-sm text-white/90 hover:bg-white/5 min-h-[44px] flex items-center"
                >
                  {i.label}
                </Link>
              ))}
            </Container>
          </nav>
        </>
      )}
    </header>
  );
}
