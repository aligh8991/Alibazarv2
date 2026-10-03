"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Locale } from "@/lib/types";

export default function RegisterPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const { signUp } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signUp({ name, phone, password });
    if (!res.ok) {
      const map: Record<string, string> = {
        exists: locale === "fa" ? "این شماره قبلاً ثبت شده" : "Phone already registered",
        invalid_phone: locale === "fa" ? "شماره موبایل نامعتبر" : "Invalid phone",
        weak_password: locale === "fa" ? "رمز حداقل ۴ کاراکتر" : "Password min 4 characters",
      };
      setError(map[res.error ?? ""] ?? (locale === "fa" ? "خطا در ثبت‌نام" : "Sign up failed"));
      return;
    }
    router.push(`/${locale}/account`);
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-md mx-auto rounded-2xl bg-white border border-brand-gold/20 p-6 sm:p-8">
          <h1 className="display text-2xl sm:text-3xl text-brand-green mb-2">
            {locale === "fa" ? "ایجاد حساب" : "Create account"}
          </h1>
          <form onSubmit={onSubmit} className="space-y-4 mt-6">
            <label className="block text-xs font-medium text-brand-green">
              {locale === "fa" ? "نام" : "Name"}
              <input
                className="input-base mt-1 min-h-[48px]"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="block text-xs font-medium text-brand-green">
              {locale === "fa" ? "موبایل" : "Mobile"}
              <input
                className="input-base mt-1 min-h-[48px]"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xxxxxxxxx"
                required
              />
            </label>
            <label className="block text-xs font-medium text-brand-green">
              {locale === "fa" ? "رمز عبور" : "Password"}
              <input
                type="password"
                className="input-base mt-1 min-h-[48px]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {error && <p className="text-sm text-brand-red">{error}</p>}
            <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
              {locale === "fa" ? "ثبت‌نام" : "Register"}
            </Button>
          </form>
          <p className="mt-6 text-sm text-center text-ink-500">
            {locale === "fa" ? "قبلاً ثبت‌نام کرده‌اید؟" : "Already registered?"}{" "}
            <Link href={`/${locale}/account/login`} className="text-brand-green underline font-medium">
              {locale === "fa" ? "ورود" : "Sign in"}
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
