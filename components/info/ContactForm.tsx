"use client";
import { useState } from "react";
import { useT } from "@/components/i18n/LanguageProvider";

export function ContactForm() {
  const t = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl bg-brand-green/5 border border-brand-green/25 p-6 text-center">
        <div className="mx-auto w-14 h-14 grid place-items-center rounded-full bg-brand-green text-brand-goldText mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-brand-green font-medium">{t("contactPage.successTitle")}</p>
        <p className="mt-1 text-sm text-ink-500">{t("contactPage.successMsg")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("contactPage.name")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-base"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-green mb-2">
            {t("contactPage.email")} <span className="text-brand-red">*</span>
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-base"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("contactPage.subject")} <span className="text-brand-red">*</span>
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input-base"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("contactPage.message")} <span className="text-brand-red">*</span>
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input-base resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-full bg-brand-green text-brand-cream hover:bg-brand-greenDeep font-semibold hover:bg-brand-greenDeep transition"
      >
        {t("contactPage.submit")}
      </button>
    </form>
  );
}