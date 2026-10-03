"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteJournalPost,
  getJournalPosts,
  saveJournalPost,
  type JournalPost,
} from "@/lib/admin/journal-store";
import type { Locale } from "@/lib/types";

export default function AdminJournalPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [list, setList] = useState<JournalPost[]>([]);
  const [editing, setEditing] = useState<JournalPost | null>(null);

  const refresh = () => setList(getJournalPosts());

  useEffect(() => {
    refresh();
  }, []);

  return (
    <AdminShell locale={locale}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="display text-3xl text-brand-green">
          {locale === "fa" ? "مجله" : "Journal"}
        </h1>
        <button
          type="button"
          className="min-h-[44px] px-5 rounded-full bg-brand-red text-white text-sm font-semibold"
          onClick={() =>
            setEditing({
              slug: `post-${Date.now()}`,
              titleFa: "عنوان جدید",
              titleEn: "New title",
              excerptFa: "",
              excerptEn: "",
              paragraphsFa: [""],
              paragraphsEn: [""],
              date: new Date().toISOString().slice(0, 10),
              categoryFa: "عمومی",
              categoryEn: "General",
              readMinutes: 3,
            } as JournalPost)
          }
        >
          {locale === "fa" ? "مطلب جدید" : "New post"}
        </button>
      </div>

      <ul className="space-y-2">
        {list.map((p) => (
          <li
            key={p.slug}
            className="rounded-xl bg-white border border-brand-gold/20 p-4 flex flex-wrap justify-between gap-2"
          >
            <div>
              <div className="font-medium">{locale === "fa" ? p.titleFa : p.titleEn}</div>
              <div className="text-xs text-ink-500">{p.slug}</div>
            </div>
            <div className="flex gap-2 text-xs">
              <button type="button" className="underline text-brand-green" onClick={() => setEditing(p)}>
                {locale === "fa" ? "ویرایش" : "Edit"}
              </button>
              <button
                type="button"
                className="underline text-brand-red"
                onClick={() => {
                  if (confirm(locale === "fa" ? "حذف شود؟" : "Delete?")) {
                    deleteJournalPost(p.slug);
                    refresh();
                  }
                }}
              >
                {locale === "fa" ? "حذف" : "Delete"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 space-y-3">
            <h2 className="display text-xl text-brand-green">
              {locale === "fa" ? "ویرایش مطلب" : "Edit post"}
            </h2>
            <input
              className="input-base"
              placeholder="titleFa"
              value={editing.titleFa}
              onChange={(e) => setEditing({ ...editing, titleFa: e.target.value })}
            />
            <input
              className="input-base"
              placeholder="titleEn"
              value={editing.titleEn}
              onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })}
            />
            <textarea
              className="input-base min-h-[100px]"
              placeholder="paragraphsFa"
              value={editing.paragraphsFa?.[0] ?? ""}
              onChange={(e) =>
                setEditing({ ...editing, paragraphsFa: [e.target.value] })
              }
            />
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 min-h-[48px] rounded-full bg-brand-red text-white font-semibold"
                onClick={() => {
                  saveJournalPost(editing);
                  setEditing(null);
                  refresh();
                }}
              >
                {locale === "fa" ? "ذخیره" : "Save"}
              </button>
              <button
                type="button"
                className="flex-1 min-h-[48px] rounded-full border"
                onClick={() => setEditing(null)}
              >
                {locale === "fa" ? "انصراف" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
