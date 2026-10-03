"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAuth } from "@/lib/auth/AuthProvider";
import { changePassword } from "@/lib/auth/storage";
import type { Locale } from "@/lib/types";

export default function AdminPasswordPage() {
  const locale = useParams<{ locale: Locale }>().locale;
  const { user } = useAuth();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "تغییر رمز عبور" : "Change password"}
      </h1>
      <form
        className="max-w-md space-y-4 rounded-2xl bg-white border border-brand-gold/20 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!user) return;
          const res = changePassword(user.id, current, next);
          if (!res.ok) {
            setMsg(
              locale === "fa"
                ? res.error === "wrong"
                  ? "رمز فعلی نادرست است"
                  : "خطا"
                : "Error"
            );
            return;
          }
          setMsg(locale === "fa" ? "رمز با موفقیت تغییر کرد" : "Password updated");
          setCurrent("");
          setNext("");
        }}
      >
        <label className="block text-xs font-medium text-brand-green">
          {locale === "fa" ? "رمز فعلی" : "Current password"}
          <input
            type="password"
            className="input-base mt-1 min-h-[48px]"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
          />
        </label>
        <label className="block text-xs font-medium text-brand-green">
          {locale === "fa" ? "رمز جدید" : "New password"}
          <input
            type="password"
            className="input-base mt-1 min-h-[48px]"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            required
          />
        </label>
        {msg && <p className="text-sm text-brand-green">{msg}</p>}
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-full bg-brand-red text-white font-semibold"
        >
          {locale === "fa" ? "ذخیره" : "Save"}
        </button>
      </form>
    </AdminShell>
  );
}
