import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function ReturnsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  const eligible = [
    t("returnsPage.eligible1"),
    t("returnsPage.eligible2"),
    t("returnsPage.eligible3"),
  ];
  const notEligible = [
    t("returnsPage.notEligible1"),
    t("returnsPage.notEligible2"),
    t("returnsPage.notEligible3"),
  ];
  const steps = [
    { n: "1", label: t("returnsPage.step1") },
    { n: "2", label: t("returnsPage.step2") },
    { n: "3", label: t("returnsPage.step3") },
    { n: "4", label: t("returnsPage.step4") },
  ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/returns`, label: t("returnsPage.title") }]}
        />

        <header className="mt-4 mb-10 max-w-2xl">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("returnsPage.title")}
          </h1>
          <p className="mt-3 text-ink-500 leading-7">
            {t("returnsPage.intro")}
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-2 mb-14">
          <div className="rounded-2xl bg-white border border-brand-gold/20 p-6">
            <h2 className="display text-lg text-brand-green mb-3">
              {t("returnsPage.eligibleTitle")}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-700 leading-7">
              {eligible.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-brand-green mt-1.5 shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-brand-creamDark/60 border border-brand-gold/20 p-6">
            <h2 className="display text-lg text-brand-green mb-3">
              {t("returnsPage.notEligibleTitle")}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-700 leading-7">
              {notEligible.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-brand-red mt-1.5 shrink-0">×</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="max-w-2xl">
          <h2 className="display text-xl sm:text-2xl text-brand-green mb-5">
            {t("returnsPage.howTitle")}
          </h2>
          <ol className="space-y-4">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-4 items-start">
                <span className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-brand-green text-brand-goldText font-bold text-sm">
                  {s.n}
                </span>
                <span className="text-sm text-ink-700 leading-7 pt-1">
                  {s.label}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </div>
  );
}