import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryIcons } from "@/components/ui/CategoryIcons";
import { ReviewForm } from "@/components/home/ReviewForm";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { WhyAliBazar } from "@/components/home/WhyAliBazar";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedStrip } from "@/components/home/FeaturedStrip";
import { categories } from "@/data/categories";
import { articles } from "@/data/journal";
import { getAllProducts } from "@/lib/products";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));
  const products = getAllProducts();
  const bestSellers = (products.filter((p) => p.isBestSeller).length
    ? products.filter((p) => p.isBestSeller)
    : products).slice(0, 4);
  const newArrivals = (products.filter((p) => p.isNew).length
    ? products.filter((p) => p.isNew)
    : products.slice().reverse()).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-green text-white">
        <div className="absolute inset-0 pattern-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green/85 via-brand-green/95 to-brand-green" />
        <Container className="relative py-16 sm:py-24 lg:py-28 text-center max-w-3xl">
          <p className="text-brand-goldText text-xs tracking-[0.35em] uppercase mb-5">
            {t("hero.eyebrow")}
          </p>
          <h1 className="display-home text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.15]">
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
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-goldText" />
              {t("home.heroTrust1")}
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-goldText" />
              {t("home.heroTrust2")}
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-goldText" />
              {t("home.heroTrust3")}
            </li>
          </ul>
        </Container>
      </section>

      <FeaturedStrip
        products={bestSellers.length ? bestSellers : products.slice(0, 6)}
        locale={locale}
        tomanLabel={t("product.toman")}
      />

      <section className="py-16">
        <Container>
          <div className="text-center mb-10">
            <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-green">
              {t("sections.categories.title")}
            </h2>
            <p className="mt-2 text-ink-500">{t("sections.categories.subtitle")}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/category/${c.slug}`}
                className="group flex flex-col rounded-2xl bg-white border border-brand-gold/15 overflow-hidden hover:border-brand-gold hover:shadow-cardHover hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] bg-brand-creamDark overflow-hidden">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.image}
                      alt={locale === "fa" ? c.nameFa : c.nameEn}
                      className="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-brand-green">
                      {CategoryIcons[c.slug]}
                    </div>
                  )}
                </div>
                <span className="text-sm font-medium text-ink-900 text-center py-3 px-2">
                  {locale === "fa" ? c.nameFa : c.nameEn}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {bestSellers.length > 0 && (
        <section className="py-16 bg-brand-creamDark/40">
          <Container>
            <div className="text-center mb-10">
              <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-green">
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

      <WhyAliBazar locale={locale} />

      {newArrivals.length > 0 && (
        <section className="py-16">
          <Container>
            <div className="text-center mb-10">
              <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-green">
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

      <TrustStrip locale={locale} />

      <section className="py-16 bg-brand-creamDark/40">
        <Container>
          <div className="text-center mb-10">
            <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-green">
              {t("sections.reviews.title")}
            </h2>
            <p className="mt-2 text-ink-500">{t("sections.reviews.subtitle")}</p>
          </div>
          <div className="max-w-xl mx-auto">
            <p className="text-center text-ink-500 text-sm mb-8">{t("reviews.empty")}</p>
            <ReviewForm />
          </div>
        </Container>
      </section>

            <section className="py-16 bg-white/60">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-green">
                {locale === "fa" ? "از مجله علی‌بازار" : "From the journal"}
              </h2>
              <p className="mt-2 text-ink-500 text-sm">
                {locale === "fa"
                  ? "داستان طعم، اصالت و پذیرایی ایرانی"
                  : "Stories of taste, origin, and Iranian hospitality"}
              </p>
            </div>
            <Link
              href={`/${locale}/journal`}
              className="text-sm font-medium text-brand-green underline underline-offset-4 min-h-[44px] inline-flex items-center"
            >
              {locale === "fa" ? "همه مطالب" : "All posts"}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <Link
                key={a.slug}
                href={`/${locale}/journal/${a.slug}`}
                className="group rounded-2xl bg-white border border-brand-gold/15 p-5 hover:border-brand-gold hover:shadow-card transition"
              >
                <p className="text-[11px] text-brand-goldText tracking-wide mb-2">
                  {locale === "fa" ? a.categoryFa : a.categoryEn}
                </p>
                <h3 className="font-semibold text-brand-green leading-snug">
                  {locale === "fa" ? a.titleFa : a.titleEn}
                </h3>
                <p className="mt-2 text-sm text-ink-500 line-clamp-2 leading-6">
                  {locale === "fa" ? a.excerptFa : a.excerptEn}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand-green text-white p-8 sm:p-12 text-center">
            <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden />
            <div className="relative max-w-lg mx-auto">
              <h2 className="display-home text-2xl sm:text-3xl font-bold text-brand-goldText">
                {t("sections.newsletter.title")}
              </h2>
              <p className="mt-3 text-white/80 text-sm mb-6">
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
