"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllProducts, searchProducts } from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

export function HeaderSearch({ locale }: { locale: Locale }) {
  const t = useT();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    if (q.trim().length < 1) return [];
    return searchProducts(getAllProducts(), q).slice(0, 6);
  }, [q]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const goSearch = (query?: string) => {
    const term = (query ?? q).trim();
    setOpen(false);
    router.push(
      term
        ? `/${locale}/shop?q=${encodeURIComponent(term)}`
        : `/${locale}/shop`
    );
  };

  return (
    <div ref={wrapRef} className="relative w-full max-w-2xl mx-auto">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goSearch();
        }}
        className="flex items-stretch rounded-lg overflow-hidden bg-white shadow-sm border border-brand-gold/30"
      >
        <label htmlFor="header-search" className="sr-only">
          {t("shop.search")}
        </label>
        <input
          id="header-search"
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={
            t("shop.searchPlaceholder") ||
            (locale === "fa" ? "جستجو در علی‌بازار…" : "Search AliBazar…")
          }
          className="flex-1 min-w-0 min-h-[40px] px-3 text-sm text-ink-900 placeholder:text-ink-500 outline-none bg-white"
          autoComplete="off"
        />
        <button
          type="submit"
          aria-label={t("shop.search")}
          className="min-w-[44px] min-h-[40px] px-3 bg-brand-gold text-brand-green grid place-items-center hover:bg-brand-goldLight transition"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {open && suggestions.length > 0 && (
        <ul
          className="absolute z-50 inset-x-0 top-full mt-1 rounded-xl bg-white text-ink-900 shadow-cardHover border border-brand-gold/20 overflow-hidden max-h-72 overflow-y-auto"
          role="listbox"
        >
          {suggestions.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="w-full text-start px-4 py-3 text-sm hover:bg-brand-creamDark transition min-h-[44px]"
                onClick={() => {
                  setQ(locale === "fa" ? p.nameFa : p.nameEn);
                  setOpen(false);
                  router.push(`/${locale}/product/${p.slug}`);
                }}
              >
                {locale === "fa" ? p.nameFa : p.nameEn}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="w-full text-start px-4 py-3 text-sm font-medium text-brand-green hover:bg-brand-creamDark border-t border-brand-gold/15 min-h-[44px]"
              onClick={() => goSearch()}
            >
              {locale === "fa" ? `همه نتایج برای «${q}»` : `See all results for “${q}”`}
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
