"use client";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

export default function CheckoutPage() {
  const params = useParams<{ locale: Locale }>();
  const t = useT();

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={params.locale}
          items={[{ href: `/${params.locale}/checkout`, label: t("checkout.title") }]}
        />
        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("checkout.title")}
        </h1>
        <CheckoutForm locale={params.locale} />
      </Container>
    </div>
  );
}