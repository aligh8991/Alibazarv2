"use client";
import { useEffect, useState } from "react";
import { useT } from "@/components/i18n/LanguageProvider";

export function BackToTop() {
  const t = useT();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  // Same side as LiveChat (end), stacked above the chat FAB
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("common.backToTop")}
      className="fixed z-[91] w-11 h-11 rounded-full bg-brand-green text-brand-goldText shadow-cardHover grid place-items-center hover:bg-brand-greenSoft transition end-4 bottom-[11.5rem] md:bottom-28"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
