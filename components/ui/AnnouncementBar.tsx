"use client";
import { useState } from "react";
import { Container } from "./Container";
import { useT } from "@/components/i18n/LanguageProvider";

export function AnnouncementBar() {
  const t = useT();
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="bg-brand-green text-brand-cream text-xs">
      <Container className="h-9 flex items-center justify-center relative">
        <p className="text-center px-6">{t("announce.freeShipping")}</p>
        <button
          onClick={() => setOpen(false)}
          aria-label={t("announce.dismiss")}
          className="absolute ltr:right-2 rtl:left-2 w-6 h-6 grid place-items-center hover:bg-white/10 rounded-full"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </Container>
    </div>
  );
}