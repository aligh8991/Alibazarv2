import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  const sections = [
    { title: t("privacy.s1Title"), body: t("privacy.s1Body") },
    { title: t("privacy.s2Title"), body: t("privacy.s2Body") },
    { title: t("privacy.s3Title"), body: t("privacy.s3Body") },
    { title: t("privacy.s4Title"), body: t("privacy.s4Body") },
    { title: t("privacy.s5Title"), body: t("privacy.s5Body") },
    { title: t("privacy.s6Title"), body: t("privacy.s6Body") },
  ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/privacy`, label: t("privacy.title") }]}
        />

        <header className="mt-4 mb-10 max-w-2xl">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("privacy.title")}
          </h1>
          <p className="mt-3 text-sm text-ink-500">
            {t("privacy.lastUpdated")}
          </p>
        </header>

        <div className="max-w-2xl space-y-8 text-ink-700 leading-8 text-[15px]">
          <p>{t("privacy.intro")}</p>

          {sections.map((s, i) => (
            <section key={i}>
              <h2 className="display text-lg text-brand-green mb-3">
                {s.title}
              </h2>
              <p>{s.body}</p>
            </section>
          ))}

          <section className="pt-6 border-t border-brand-gold/20">
            <p className="text-sm text-ink-500">
              {t("privacy.contactFooter")}{" "}
              <a
                href="mailto:info@alibazar.com"
                dir="ltr"
                className="text-brand-red underline"
              >
                info@alibazar.com
              </a>
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}