"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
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

  const link = (p: string) => `/${locale}${p}`;

  // Close the language dropdown when clicking outside
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const navItems = [
    { href: "/shop", label: t("nav.shop") },
    { href: "/shop", label: t("nav.categories") },
    { href: "/gifts", label: t("nav.gifts") },
    { href: "/wholesale", label: t("nav.wholesale") },
    { href: "/journal", label: t("nav.journal") },
    { href: "/about", label: t("nav.about") },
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

      <Container className="grid grid-cols-3 items-center h-16 gap-2">
        {/* LEFT — Menu (mobile) + Nav (desktop) */}
        <div className="flex items-center ltr:justify-start rtl:justify-start">
          <button
            className="lg:hidden p-2"
            aria-label={t("nav.menu")}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((i) => (
              <Link
                key={i.href + i.label}
                href={link(i.href)}
                className="text-sm text-white/90 hover:text-brand-goldText transition"
              >
                {i.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* CENTER — Logo */}
        <div className="flex justify-center">
          <Link href={link("")} className="font-extrabold text-xl tracking-tight whitespace-nowrap">
            {locale === "fa" ? (
              <>
                علی‌<span className="text-brand-gold">بازار</span>
              </>
            ) : (
              <span className="display !text-2xl">
                Ali<span className="text-brand-goldText">Bazar</span>
              </span>
            )}
          </Link>
        </div>

        {/* RIGHT — Language + Account + Cart */}
        <div className="flex items-center justify-end gap-1">
          {/* Language: globe with dropdown */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              aria-label={t("nav.menu")}
              aria-expanded={langOpen}
              className="p-2 hover:text-brand-goldText transition"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
              </svg>
            </button>

            {langOpen && (
              <div className="absolute ltr:right-0 rtl:left-0 top-full mt-2 w-32 rounded-xl bg-white text-brand-green shadow-cardHover border border-brand-gold/20 overflow-hidden animate-fadeIn z-50">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    className={`w-full text-start px-4 py-2.5 text-sm transition ${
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
            className="p-2 hover:text-brand-goldText transition"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            onClick={cart.openCart}
            aria-label={t("nav.cart")}
            className="relative p-2 hover:text-brand-goldText transition"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M6 6L5 3H2" strokeLinecap="round" />
            </svg>
            {cart.count > 0 && (
              <span className="absolute -top-0.5 ltr:-right-0.5 rtl:-left-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-gold text-brand-green text-[10px] font-bold grid place-items-center">
                {cart.count}
              </span>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden border-t border-white/10 bg-brand-green">
          <Container className="py-3 flex flex-col gap-1">
            {navItems.map((i) => (
              <Link
                key={i.href + i.label}
                href={link(i.href)}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 px-2 rounded-lg text-sm text-white/90 hover:bg-white/5"
              >
                {i.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}