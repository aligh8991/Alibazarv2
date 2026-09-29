"use client";
import { useState } from "react";
import { useT } from "@/components/i18n/LanguageProvider";

export function ReviewForm() {
  const t = useT();
  const [rating, setRating] = useState(0);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-xl bg-brand-green/5 border border-brand-green/25 p-5 text-brand-green text-sm text-center">
        {t("review.success")}
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="bg-white border border-brand-gold/20 rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("review.name")}
        </label>
        <input
          type="text"
          required
          placeholder={t("review.namePlaceholder")}
          className="w-full px-4 py-3 rounded-xl border border-brand-gold/30 bg-brand-cream text-sm focus:border-brand-gold outline-none"
        />
      </div>

      {/* Star rating picker */}
      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("review.ratingLabel")}
        </label>
        <div className="flex gap-1.5 text-3xl select-none">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              aria-label={`${n} / 5`}
              className={`transition-transform hover:scale-110 leading-none ${
                n <= rating ? "text-brand-goldText" : "text-ink-300"
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-green mb-2">
          {t("review.textLabel")}
        </label>
        <textarea
          required
          rows={4}
          placeholder={t("review.textPlaceholder")}
          className="w-full px-4 py-3 rounded-xl border border-brand-gold/30 bg-brand-cream text-sm focus:border-brand-gold outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-full bg-brand-green text-brand-cream hover:bg-brand-greenDeep font-semibold hover:bg-brand-greenDeep transition"
      >
        {t("review.submit")}
      </button>
    </form>
  );
}