import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { shippingMethods } from "@/lib/orders/shipping";
import { formatToman } from "@/lib/format";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function ShippingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/shipping`, label: t("shippingPage.title") }]}
        />

        <header className="mt-4 mb-10 max-w-2xl">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("shippingPage.title")}
          </h1>
          <p className="mt-3 text-ink-500 leading-7">
            {t("shippingPage.intro")}
          </p>
        </header>

        {/* Methods */}
        <section className="mb-14">
          <h2 className="display text-xl sm:text-2xl text-brand-green mb-5">
            {t("shippingPage.methods")}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {shippingMethods.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-white border border-brand-gold/20 p-5"
              >
                <h3 className="font-semibold text-brand-green">
                  {locale === "fa" ? m.nameFa : m.nameEn}
                </h3>
                <p className="mt-1 text-xs text-ink-500">
                  {locale === "fa" ? m.descFa : m.descEn}
                </p>
                <div className="mt-4 pt-4 border-t border-brand-gold/15 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ink-500">{t("shippingPage.eta")}</span>
                    <span className="font-medium text-ink-900">
                      {locale === "fa" ? m.etaFa : m.etaEn}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-500">{t("shippingPage.cost")}</span>
                    <span className="font-bold text-brand-red">
                      {formatToman(m.costToman, locale, t("product.toman"))}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Free shipping + Packaging */}
        <section className="grid gap-6 lg:grid-cols-2 mb-14">
          <div className="rounded-2xl bg-brand-creamDark/60 border border-brand-gold/20 p-6">
            <h2 className="display text-xl text-brand-green mb-3">
              {t("shippingPage.freeTitle")}
            </h2>
            <p className="text-sm text-ink-700 leading-7">
              {t("shippingPage.freeBody")}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-brand-gold/20 p-6">
            <h2 className="display text-xl text-brand-green mb-3">
              {t("shippingPage.packTitle")}
            </h2>
            <p className="text-sm text-ink-700 leading-7">
              {t("shippingPage.packBody")}
            </p>
          </div>
        </section>

        {/* Tracking */}
        <section className="max-w-2xl">
          <h2 className="display text-xl sm:text-2xl text-brand-green mb-3">
            {t("shippingPage.trackTitle")}
          </h2>
          <p className="text-sm text-ink-700 leading-7">
            {t("shippingPage.trackBody")}
          </p>
        </section>
      </Container>
    </div>
  );
}