import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhyAliBazar } from "@/components/home/WhyAliBazar";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function AboutPage({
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
          items={[{ href: `/${locale}/about`, label: t("nav.about") }]}
        />

        {/* Hero */}
        <section className="relative mt-4 mb-14 overflow-hidden rounded-3xl bg-brand-green text-white">
          <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden />
          <div className="relative px-6 py-14 sm:px-12 sm:py-20 text-center max-w-3xl mx-auto">
            <p className="text-brand-goldText text-xs tracking-[0.35em] uppercase mb-4">
              {t("about.eyebrow")}
            </p>
            <h1 className="display text-3xl sm:text-5xl font-bold leading-tight">
              {t("about.title")}
            </h1>
            <p className="mt-5 text-white/80 leading-7 text-sm sm:text-base">
              {t("about.subtitle")}
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="max-w-2xl mx-auto mb-16">
          <div className="space-y-5 text-ink-700 leading-8 text-[15px] sm:text-base">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
        </section>
      </Container>

      {/* Values reuse */}
      <WhyAliBazar locale={locale} />

      <Container>
        <section className="mt-16 text-center">
          <p className="text-ink-500 mb-6">{t("about.ctaText")}</p>
          <Link
            href={`/${locale}/shop`}
            className="inline-block rounded-full bg-brand-green text-brand-cream hover:bg-brand-greenDeep px-8 py-3.5 font-semibold hover:bg-brand-greenDeep transition"
          >
            {t("about.cta")}
          </Link>
        </section>
      </Container>
    </div>
  );
}