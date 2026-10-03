import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WholesaleForm } from "@/components/info/WholesaleForm";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function WholesalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  const benefits = [
    { title: t("wholesalePage.b1Title"), desc: t("wholesalePage.b1Desc") },
    { title: t("wholesalePage.b2Title"), desc: t("wholesalePage.b2Desc") },
    { title: t("wholesalePage.b3Title"), desc: t("wholesalePage.b3Desc") },
    { title: t("wholesalePage.b4Title"), desc: t("wholesalePage.b4Desc") },
  ];

  const tiers =
    locale === "fa"
      ? [
          { range: "۱ – ۵ کیلوگرم", discount: t("wholesalePage.tier1") },
          { range: "۵ – ۲۰ کیلوگرم", discount: t("wholesalePage.tier2") },
          { range: "۲۰ – ۱۰۰ کیلوگرم", discount: t("wholesalePage.tier3") },
          { range: "بیش از ۱۰۰ کیلوگرم", discount: t("wholesalePage.tier4") },
        ]
      : [
          { range: "1 – 5 kg", discount: t("wholesalePage.tier1") },
          { range: "5 – 20 kg", discount: t("wholesalePage.tier2") },
          { range: "20 – 100 kg", discount: t("wholesalePage.tier3") },
          { range: "+100 kg", discount: t("wholesalePage.tier4") },
        ];

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/wholesale`, label: t("nav.wholesale") }]}
        />

        <section className="relative mt-4 mb-14 overflow-hidden rounded-3xl bg-brand-green text-white">
          <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden />
          <div className="relative px-6 py-14 sm:px-12 sm:py-20 max-w-3xl">
            <p className="text-brand-goldText text-xs tracking-[0.35em] uppercase mb-4">
              {t("wholesalePage.eyebrow")}
            </p>
            <h1 className="display text-3xl sm:text-5xl font-bold leading-tight">
              {t("wholesalePage.title")}
            </h1>
            <p className="mt-5 text-white/80 leading-7 text-sm sm:text-base">
              {t("wholesalePage.subtitle")}
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-14">
          <h2 className="display text-2xl text-brand-green mb-6">
            {t("wholesalePage.benefitsTitle")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-white border border-brand-gold/20 p-5"
              >
                <h3 className="font-semibold text-brand-green">{b.title}</h3>
                <p className="mt-2 text-xs text-ink-500 leading-6">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bulk pricing tiers */}
        <section className="mb-14">
          <h2 className="display text-2xl text-brand-green mb-6">
            {t("wholesalePage.tiersTitle")}
          </h2>
          <div className="overflow-hidden rounded-2xl border border-brand-gold/20 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-creamDark/60 text-brand-green">
                  <th className="text-start px-5 py-3 font-semibold">
                    {t("wholesalePage.tierVolume")}
                  </th>
                  <th className="text-start px-5 py-3 font-semibold">
                    {t("wholesalePage.tierDiscount")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((tier, i) => (
                  <tr
                    key={tier.range}
                    className={i % 2 ? "bg-brand-creamDark/20" : ""}
                  >
                    <td className="px-5 py-3 font-medium text-ink-900">
                      {tier.range}
                    </td>
                    <td className="px-5 py-3 text-brand-red font-bold">
                      {tier.discount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-500">
            {t("wholesalePage.tierNote")}
          </p>
        </section>

        {/* Form */}
        <section className="max-w-2xl">
          <h2 className="display text-2xl text-brand-green mb-2">
            {t("wholesalePage.formTitle")}
          </h2>
          <p className="mb-6 text-sm text-ink-500">
            {t("wholesalePage.formSubtitle")}
          </p>
          <WholesaleForm />
        </section>
      </Container>
    </div>
  );
}