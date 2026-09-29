import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion, type QAItem } from "@/components/info/FAQAccordion";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  const items: QAItem[] = [
    { q: t("faqPage.q1"), a: t("faqPage.a1") },
    { q: t("faqPage.q2"), a: t("faqPage.a2") },
    { q: t("faqPage.q3"), a: t("faqPage.a3") },
    { q: t("faqPage.q4"), a: t("faqPage.a4") },
    { q: t("faqPage.q5"), a: t("faqPage.a5") },
    { q: t("faqPage.q6"), a: t("faqPage.a6") },
    { q: t("faqPage.q7"), a: t("faqPage.a7") },
    { q: t("faqPage.q8"), a: t("faqPage.a8") },
  ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/faq`, label: t("faqPage.title") }]}
        />

        <header className="mt-4 mb-10 max-w-2xl">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("faqPage.title")}
          </h1>
          <p className="mt-3 text-ink-500 leading-7">{t("faqPage.subtitle")}</p>
        </header>

        <div className="max-w-3xl">
          <FAQAccordion items={items} />
        </div>

        <div className="mt-14 max-w-3xl text-center rounded-2xl bg-brand-creamDark/60 border border-brand-gold/20 p-8">
          <p className="text-brand-green font-medium">{t("faqPage.stillHelp")}</p>
          <Link
            href={`/${locale}/contact`}
            className="mt-4 inline-block rounded-full bg-brand-green text-brand-cream hover:bg-brand-greenDeep px-6 py-3 font-semibold hover:bg-brand-greenDeep transition text-sm"
          >
            {t("nav.contact")}
          </Link>
        </div>
      </Container>
    </div>
  );
}