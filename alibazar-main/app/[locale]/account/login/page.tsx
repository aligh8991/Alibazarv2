"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Locale } from "@/lib/types";

export default function LoginPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const { signIn } = useAuth();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signIn(phone, password);
    if (!res.ok) {
      setError(locale === "fa" ? "شماره یا رمز نادرست است" : "Invalid phone or password");
      return;
    }
    router.push(`/${locale}/account`);
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-md mx-auto rounded-2xl bg-white border border-brand-gold/20 p-6 sm:p-8">
          <h1 className="display text-2xl sm:text-3xl text-brand-green mb-2">
            {locale === "fa" ? "ورود به حساب" : "Sign in"}
          </h1>
          <p className="text-sm text-ink-500 mb-6">
            {locale === "fa" ? "به علی‌بازار خوش آمدید" : "Welcome back to AliBazar"}
          </p>
          <form onSubmit={onSubmit} className="space-y-4">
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
              {locale === "fa" ? "ورود" : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-sm text-center text-ink-500">
            {locale === "fa" ? "حساب ندارید؟" : "No account?"}{" "}
            <Link href={`/${locale}/account/register`} className="text-brand-green underline font-medium">
              {locale === "fa" ? "ثبت‌نام" : "Register"}
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
