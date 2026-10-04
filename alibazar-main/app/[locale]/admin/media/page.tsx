"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import type { Locale } from "@/lib/types";

const KEY = "alibazar.admin.media.v1";

type MediaItem = { id: string; url: string; label: string };

function load(): MediaItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function save(list: MediaItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export default function AdminMediaPage() {
  const locale = useParams<{ locale: Locale }>().locale;
  const [list, setList] = useState<MediaItem[]>([]);
  const [url, setUrl] = useState("");
  const [label, setLabel] = useState("");
  const refresh = () => setList(load());
  useEffect(() => refresh(), []);

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-2">
        {locale === "fa" ? "رسانه / تصاویر" : "Media"}
      </h1>
      <p className="text-sm text-ink-500 mb-6">
        {locale === "fa"
          ? "آدرس تصویر را وارد کنید (آپلود فایل واقعی بعداً با فضای ابری)."
          : "Paste image URLs (file upload comes with cloud storage later)."}
      </p>
      <form
        className="flex flex-col sm:flex-row gap-2 mb-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!url.trim()) return;
          const next = [
            { id: crypto.randomUUID(), url: url.trim(), label: label || url },
            ...load(),
          ];
          save(next);
          setUrl("");
          setLabel("");
          refresh();
        }}
      >
        <input
          className="input-base min-h-[44px] flex-1"
          dir="ltr"
          placeholder="https://..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          className="input-base min-h-[44px] sm:max-w-[160px]"
          placeholder={locale === "fa" ? "برچسب" : "Label"}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <button
          type="submit"
          className="min-h-[44px] px-5 rounded-full bg-brand-red text-white text-sm font-semibold"
        >
          {locale === "fa" ? "افزودن" : "Add"}
        </button>
      </form>
      <ul className="space-y-2">
        {list.map((m) => (
          <li
            key={m.id}
            className="rounded-xl bg-white border border-brand-gold/20 p-3 flex justify-between gap-2 items-center"
          >
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{m.label}</div>
              <div className="text-xs text-ink-500 truncate" dir="ltr">
                {m.url}
              </div>
            </div>
            <button
              type="button"
              className="text-xs text-brand-red underline shrink-0"
              onClick={() => {
                save(load().filter((x) => x.id !== m.id));
                refresh();
              }}
            >
              {locale === "fa" ? "حذف" : "Delete"}
            </button>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
