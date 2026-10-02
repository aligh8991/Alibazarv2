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
  const menuRef = useRef<HTMLElement>(null);

  const link = (p: string) => `/${locale}${p}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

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
    if (next === locale) return;
    const parts = pathname.split("/").filter(Boolean);
    parts[0] = next;
    router.push("/" + parts.join("/"));
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-brand-green text-white shadow-md">
      <div className="h-0.5 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

      {/* Amazon-style main row: menu+logo | search | account+cart */}
      <Container className="flex items-center gap-2 sm:gap-3 h-14 sm:h-16">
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
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <Link
            href={link("")}
            className="display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap"
          >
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

        <div className="hidden sm:block flex-1 min-w-0 px-1">
          <HeaderSearch locale={locale} />
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 ms-auto">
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

      {/* Mobile search */}
      <div className="sm:hidden px-3 pb-3">
        <HeaderSearch locale={locale} />
      </div>

      {/* Deliver-to */}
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

      {/* Mobile menu + language inside */}
      {menuOpen && (
        <>
          <button
            type="button"
            className="lg:hidden fixed inset-0 top-[7.5rem] z-30 bg-black/40"
            aria-label={locale === "fa" ? "بستن منو" : "Close menu"}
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
              <div className="mt-2 pt-3 border-t border-white/10">
                <p className="px-2 text-xs text-white/60 mb-1">
                  {locale === "fa" ? "زبان" : "Language"}
                </p>
                <div className="flex gap-2 px-2">
                  {locales.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => switchLocale(l)}
                      className={`min-h-[44px] px-4 rounded-full text-sm ${
                        l === locale
                          ? "bg-brand-gold text-brand-green font-semibold"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {l === "fa" ? "فارسی" : "English"}
                    </button>
                  ))}
                </div>
              </div>
            </Container>
          </nav>
        </>
      )}

      {/* Desktop secondary nav (Amazon-like under search) */}
      <div className="hidden lg:block border-t border-white/10">
        <Container className="flex items-center gap-5 h-10 text-sm">
          <button
            type="button"
            className="flex items-center gap-1 hover:text-brand-goldText"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
            {locale === "fa" ? "همه" : "All"}
          </button>
          {navItems.map((i) => (
            <Link
              key={i.href + i.label}
              href={link(i.href)}
              className="text-white/90 hover:text-brand-goldText whitespace-nowrap"
            >
              {i.label}
            </Link>
          ))}
        </Container>
      </div>

      {/* Desktop "All" panel with language */}
      {menuOpen && (
        <div className="hidden lg:block absolute inset-x-0 top-full z-50">
          <button
            type="button"
            className="fixed inset-0 bg-black/30"
            aria-label="Close"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative bg-brand-green border-t border-white/10 shadow-lg max-w-md mx-4 mt-0 rounded-b-xl p-4">
            <div className="flex flex-col gap-1">
              {navItems.map((i) => (
                <Link
                  key={"d-" + i.href + i.label}
                  href={link(i.href)}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 px-2 rounded-lg text-sm text-white/90 hover:bg-white/5"
                >
                  {i.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="px-2 text-xs text-white/60 mb-2">
                {locale === "fa" ? "زبان" : "Language"}
              </p>
              <div className="flex gap-2 px-2">
                {locales.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => switchLocale(l)}
                    className={`min-h-[40px] px-4 rounded-full text-sm ${
                      l === locale
                        ? "bg-brand-gold text-brand-green font-semibold"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {l === "fa" ? "فارسی" : "English"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
