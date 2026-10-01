"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import { DEFAULT_ADMIN } from "@/lib/auth/storage";
import type { Locale } from "@/lib/types";

export default function AdminLoginPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const { signIn } = useAuth();
  const router = useRouter();
  const [phone, setPhone] = useState(DEFAULT_ADMIN.phone);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signIn(phone, password);
    if (!res.ok) {
      setError(locale === "fa" ? "شماره یا رمز نادرست است" : "Invalid credentials");
      return;
    }
    router.push(`/${locale}/admin`);
  };

  return (
    <div className="py-16">
      <Container>
        <div className="max-w-md mx-auto rounded-2xl bg-white border border-brand-gold/20 p-6 sm:p-8">
          <h1 className="display text-2xl text-brand-green mb-2">
            {locale === "fa" ? "ورود مدیر" : "Admin sign in"}
          </h1>
          <p className="text-xs text-ink-500 mb-6">
            {locale === "fa"
              ? `پیش‌فرض: ${DEFAULT_ADMIN.phone} / ${DEFAULT_ADMIN.password}`
              : `Default: ${DEFAULT_ADMIN.phone} / ${DEFAULT_ADMIN.password}`}
          </p>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-brand-green">
                {locale === "fa" ? "موبایل" : "Phone"}
              </label>
              <input
                className="input-base mt-1 min-h-[48px]"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                dir="ltr"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-brand-green">
                {locale === "fa" ? "رمز عبور" : "Password"}
              </label>
              <input
                type="password"
                className="input-base mt-1 min-h-[48px]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-sm text-brand-red">{error}</p>}
            <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
              {locale === "fa" ? "ورود" : "Sign in"}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}
