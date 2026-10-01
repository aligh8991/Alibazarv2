"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountTabs } from "@/components/account/AccountTabs";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Locale } from "@/lib/types";

export default function ProfilePage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const { user, ready, updateProfile } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/${locale}/account/login`);
      return;
    }
    setName(user.name);
    setEmail(user.email ?? "");
  }, [ready, user, locale, router]);

  if (!ready || !user) {
    return (
      <Container className="py-20 text-center text-ink-500 text-sm">
        …
      </Container>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[
            { href: `/${locale}/account`, label: locale === "fa" ? "حساب" : "Account" },
            { href: `/${locale}/account/profile`, label: locale === "fa" ? "پروفایل" : "Profile" },
          ]}
        />
        <h1 className="display text-3xl text-brand-green mt-4 mb-8">
          {locale === "fa" ? "پروفایل" : "Profile"}
        </h1>
        <AccountTabs locale={locale} />
        <form
          className="max-w-md space-y-4 rounded-2xl bg-white border border-brand-gold/20 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile({ name, email });
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
        >
          <label className="block text-xs font-medium text-brand-green">
            {locale === "fa" ? "نام" : "Name"}
            <input
              className="input-base mt-1 min-h-[48px]"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="block text-xs font-medium text-brand-green">
            {locale === "fa" ? "موبایل" : "Phone"}
            <input className="input-base mt-1 min-h-[48px]" value={user.phone} disabled dir="ltr" />
          </label>
          <label className="block text-xs font-medium text-brand-green">
            Email
            <input
              className="input-base mt-1 min-h-[48px]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              dir="ltr"
            />
          </label>
          <Button type="submit" variant="primary" size="md">
            {saved
              ? locale === "fa"
                ? "ذخیره شد"
                : "Saved"
              : locale === "fa"
                ? "ذخیره"
                : "Save"}
          </Button>
        </form>
      </Container>
    </div>
  );
}
