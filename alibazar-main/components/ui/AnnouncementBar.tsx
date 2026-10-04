"use client";
import { useEffect, useState } from "react";
import { Container } from "./Container";
import { useT } from "@/components/i18n/LanguageProvider";

const STORAGE_KEY = "alibazar.announce.dismissed.v1";

export function AnnouncementBar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      setOpen(dismissed !== "1");
    } catch {
      setOpen(true);
    }
    setReady(true);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  if (!ready || !open) return null;

  return (
    <div className="bg-brand-gold text-brand-green text-xs">
      <Container className="h-9 flex items-center justify-center relative">
        <p className="text-center px-8 font-medium">{t("announce.freeShipping")}</p>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t("announce.dismiss")}
          className="absolute end-2 min-w-[36px] min-h-[36px] grid place-items-center hover:bg-black/10 rounded-full transition"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </Container>
    </div>
  );
}
