import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryIcons } from "@/components/ui/CategoryIcons";
import { ReviewForm } from "@/components/home/ReviewForm";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { WhyAliBazar } from "@/components/home/WhyAliBazar";
import { TrustStrip } from "@/components/home/TrustStrip";
import { getAllProducts } from "@/lib/products";
import { getPopulatedCategoriesWithCounts } from "@/lib/categories";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));
  const products = getAllProducts();
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const categoryTiles = getPopulatedCategoriesWithCounts();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-green text-white">
        <div className="absolute inset-0 pattern-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green/85 via-brand-green/95 to-brand-green" />
        <Container className="relative py-16 sm:py-24 lg:py-28 text-center max-w-3xl">
          <p className="text-brand-goldText text-xs tracking-[0.35em] uppercase mb-5">
            {t("hero.eyebrow")}
          </p>
          <h1 className="display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.15]">
            {t("hero.title")}
          </h1>
          <p className="mt-6 text-white/80 leading-7 text-sm sm:text-base mx-auto max-w-2xl">
            {t("hero.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap gap-4 justify-center">
            <ButtonLink href={`/${locale}/shop`} variant="gold" size="lg">
              {t("hero.cta")} →
            </ButtonLink>
            <ButtonLink
              href={`/${locale}/about`}
              variant="ghost"
              size="lg"
              className="!text-white !border-white/40"
            >
              {t("hero.ctaSecondary")}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* CATEGORIES */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-10">
            <h2 className="display text-2xl sm:text-3xl font-bold text-brand-green">
              {t("sections.categories.title")}
            </h2>
            <p className="mt-2 text-ink-500">{t("sections.categories.subtitle")}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categoryTiles.map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/category/${c.slug}`}
                className="group relative flex flex-col items-center gap-3 rounded-2xl bg-white border border-brand-gold/15 p-6 hover:border-brand-gold hover:shadow-card transition"
              >
                <div className="w-14 h-14 grid place-items-center rounded-full bg-brand-creamDark text-brand-green group-hover:bg-brand-green group-hover:text-brand-goldText transition">
                  {CategoryIcons[c.slug]}
                </div>
                <span className="text-sm font-medium text-ink-900 text-center">
                  {locale === "fa" ? c.nameFa : c.nameEn}
                </span>
                <span className="text-[10px] text-ink-500">
                  {c.count} {locale === "fa" ? "محصول" : "items"}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* BEST SELLERS */}
      {bestSellers.length > 0 && (
        <section className="py-16 bg-brand-creamDark/40">
          <Container>
            <div className="text-center mb-10">
              <h2 className="display text-2xl sm:text-3xl font-bold text-brand-green">
                {locale === "fa" ? "پرفروش‌ترین‌ها" : "Best sellers"}
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {bestSellers.map((p) => (
                <ProductCard key={p.id} p={p} locale={locale} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href={`/${locale}/shop`}
                className="text-brand-red font-semibold hover:text-brand-redDark underline underline-offset-4"
              >
                {t("common.viewAll")}
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* WHY */}
      <WhyAliBazar locale={locale} />

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section className="py-16">
          <Container>
            <div className="text-center mb-10">
              <h2 className="display text-2xl sm:text-3xl font-bold text-brand-green">
                {locale === "fa" ? "جدیدترین‌ها" : "New arrivals"}
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} p={p} locale={locale} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* TRUST STRIP */}
      <TrustStrip locale={locale} />

      {/* REVIEWS */}
      <section className="py-16 bg-brand-creamDark/40">
        <Container>
          <div className="text-center mb-10">
            <h2 className="display text-2xl sm:text-3xl font-bold text-brand-green">
              {t("sections.reviews.title")}
            </h2>
            <p className="mt-2 text-ink-500">{t("sections.reviews.subtitle")}</p>
          </div>
          <div className="max-w-xl mx-auto">
            <p className="text-center text-ink-500 text-sm mb-8">
              {t("reviews.empty")}
            </p>
            <ReviewForm />
          </div>
        </Container>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand-green text-white p-8 sm:p-12 text-center">
            <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden />
            <div className="relative max-w-lg mx-auto">
              <h2 className="display text-2xl sm:text-3xl font-bold text-brand-goldText">
                {t("sections.newsletter.title")}
              </h2>
              <p className="mt-3 text-white/80 text-sm">
                {t("sections.newsletter.subtitle")}
              </p>
              <NewsletterForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}