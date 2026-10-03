"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/types";

export function LiveChat() {
  const params = useParams<{ locale?: string }>();
  const locale = (params?.locale as Locale) || "fa";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const wa = siteConfig.contact?.whatsapp || "989000000000";
  const waUrl = `https://wa.me/${wa}?text=${encodeURIComponent(
    locale === "fa"
      ? "سلام، از سایت علی‌بازار پیام می‌دهم."
      : "Hello, I'm messaging from the AliBazar website."
  )}`;

  return (
    <div className="fixed bottom-28 end-4 z-[90] md:bottom-8 flex flex-col items-end gap-3 pointer-events-auto">
      {open && (
        <div className="w-[min(100vw-2rem,20rem)] rounded-2xl bg-white border border-brand-gold/25 shadow-cardHover overflow-hidden animate-fadeIn">
          <div className="bg-brand-green text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">
                {locale === "fa" ? "پشتیبانی علی‌بازار" : "AliBazar Support"}
              </p>
              <p className="text-[11px] text-white/70">
                {locale === "fa" ? "معمولاً در چند دقیقه پاسخ می‌دهیم" : "We usually reply within minutes"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-w-[36px] min-h-[36px] grid place-items-center rounded-full hover:bg-white/10"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <div className="p-4 space-y-3 text-sm text-ink-700">
            <p>
              {locale === "fa"
                ? "برای مشاوره محصول، سفارش عمده یا پیگیری خرید، از واتساپ با ما در ارتباط باشید."
                : "For product advice, wholesale, or order help, reach us on WhatsApp."}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-[#25D366] text-white font-semibold text-sm"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.3A9.9 9.9 0 0 0 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm5.5 14.2c-.2.6-1.2 1.1-1.9 1.2-.5.1-1.1.2-3.2-.7-2.7-1.1-4.4-3.9-4.5-4.1-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.7 2 .8 2.1.1.2.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.3-.5.5-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.9.9 2.2 1.1.3.2.5.3.6.4.1.2.1.9-.1 1.5z" />
              </svg>
              {locale === "fa" ? "گفتگو در واتساپ" : "Chat on WhatsApp"}
            </a>
            <a
              href={`/${locale}/contact`}
              className="block text-center text-xs text-brand-green underline py-1"
            >
              {locale === "fa" ? "یا از فرم تماس استفاده کنید" : "Or use the contact form"}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-brand-green text-brand-goldText shadow-cardHover grid place-items-center border border-brand-gold/30 hover:scale-105 transition"
        aria-label={locale === "fa" ? "گفتگوی آنلاین" : "Live chat"}
      >
        {open ? (
          <span className="text-2xl leading-none">×</span>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 6h16v10H8l-4 3V6z" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </div>
  );
}
