"use client";
import { useState } from "react";
import { useT } from "@/components/i18n/LanguageProvider";

const DISCOUNT_CODE = "ALIBAZAR10";

export function NewsletterForm() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="mt-6 rounded-2xl bg-brand-gold/15 border border-brand-gold/40 p-5 text-center">
        <p className="text-brand-goldText text-sm">{t("newsletter.success")}</p>
        <p className="mt-2 text-white font-bold text-xl tracking-[0.2em] font-mono">
          {DISCOUNT_CODE}
        </p>
        <p className="mt-1 text-white/60 text-xs">{t("newsletter.codeHint")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("newsletter.placeholder")}
        className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder:text-white/50 focus:border-brand-gold outline-none text-sm"
      />
      <button
        type="submit"
        className="rounded-full bg-brand-gold text-brand-green px-6 py-3 font-semibold hover:bg-brand-goldLight transition text-sm"
      >
        {t("newsletter.button")}
      </button>
    </form>
  );
}