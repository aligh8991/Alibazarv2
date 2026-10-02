"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteReview,
  getReviews,
  setReviewStatus,
  type Review,
} from "@/lib/admin/reviews-store";
import type { Locale } from "@/lib/types";
import { reviewStatusLabel } from "@/lib/admin/labels";

export default function AdminReviewsPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [list, setList] = useState<Review[]>([]);

  const refresh = () => setList(getReviews());

  useEffect(() => {
    refresh();
  }, []);

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "نظرات" : "Reviews"}
      </h1>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">
          {locale === "fa"
            ? "نظری ثبت نشده. نظرات جدید از صفحه محصول اینجا می‌آیند."
            : "No reviews yet. New reviews from product pages appear here."}
        </p>
      ) : (
        <ul className="space-y-3">
          {list.map((r) => (
            <li key={r.id} className="rounded-2xl bg-white border border-brand-gold/20 p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <div className="font-medium">{r.author}</div>
                  <div className="text-xs text-ink-500">
                    {r.productName} · {r.rating}/5 · {reviewStatusLabel(r.status, locale)}
                  </div>
                </div>
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    className="underline text-brand-green"
                    onClick={() => {
                      setReviewStatus(r.id, "approved");
                      refresh();
                    }}
                  >
                    {locale === "fa" ? "تأیید" : "Approve"}
                  </button>
                  <button
                    type="button"
                    className="underline text-ink-500"
                    onClick={() => {
                      setReviewStatus(r.id, "hidden");
                      refresh();
                    }}
                  >
                    {locale === "fa" ? "مخفی" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className="underline text-brand-red"
                    onClick={() => {
                      deleteReview(r.id);
                      refresh();
                    }}
                  >
                    {locale === "fa" ? "حذف" : "Delete"}
                  </button>
                </div>
              </div>
              <p className="mt-2 text-sm text-ink-700">{r.body}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
