import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { giftProducts } from "@/data/gifts";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const OCCASION_MAP: Record<string, string[]> = {
  nowruz: ["gift-nowruz-classic", "gift-nowruz-deluxe"],
  yalda: ["gift-yalda"],
  wedding: ["gift-wedding"],
};

export default async function GiftsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  const pick = (ids: string[]) =>
    giftProducts.filter((g) => ids.includes(g.id));

  const sections = [
    {
      key: "nowruz",
      titleFa: "هدیه نوروزی",
      titleEn: "Nowruz Gifts",
      descFa: "هدیه‌ای اصیل برای تبریک سال نو",
      descEn: "An authentic gift to welcome the new year",
      products: pick(OCCASION_MAP.nowruz),
      accent: "from-brand-green to-brand-greenSoft",
    },
    {
      key: "yalda",
      titleFa: "شب یلدا",
      titleEn: "Yalda Night",
      descFa: "دورهمی گرم با طعم‌های اصیل ایرانی",
      descEn: "A warm gathering with authentic Persian flavors",
      products: pick(OCCASION_MAP.yalda),
      accent: "from-brand-red to-brand-redDark",
    },
    {
      key: "wedding",
      titleFa: "عروسی",
      titleEn: "Weddings",
      descFa: "هدیه‌ای شایسته برای شروع یک زندگی",
      descEn: "A gift worthy of a new life together",
      products: pick(OCCASION_MAP.wedding),
      accent: "from-brand-gold to-brand-goldLight",
    },
  ];

  const allGifts = giftProducts;

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/gifts`, label: t("nav.gifts") }]}
        />

        {/* Hero */}
        <section className="relative mt-4 mb-16 overflow-hidden rounded-3xl bg-brand-green text-white">
          <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden />
          <div className="relative px-6 py-14 sm:px-12 sm:py-20 text-center max-w-2xl mx-auto">
            <p className="text-brand-goldText text-xs tracking-[0.35em] uppercase mb-4">
              {t("gifts.eyebrow")}
            </p>
            <h1 className="display text-3xl sm:text-5xl font-bold leading-tight">
              {t("gifts.title")}
            </h1>
            <p className="mt-5 text-white/80 leading-7 text-sm sm:text-base">
              {t("gifts.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <ButtonLink href={`/${locale}/category/gifts`} variant="primary" size="lg">
                {t("gifts.viewAll")}
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Occasion sections */}
        {sections.map((sec) => (
          <section key={sec.key} className="mb-16">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="display text-2xl sm:text-3xl text-brand-green">
                  {locale === "fa" ? sec.titleFa : sec.titleEn}
                </h2>
                <p className="mt-1.5 text-sm text-ink-500">
                  {locale === "fa" ? sec.descFa : sec.descEn}
                </p>
              </div>
              <Link
                href={`/${locale}/category/gifts`}
                className="text-sm text-brand-red hover:text-brand-redDark underline underline-offset-4"
              >
                {t("common.viewAll")}
              </Link>
            </div>

            {sec.products.length === 0 ? (
              <p className="text-ink-500 text-sm">{t("gifts.comingSoon")}</p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sec.products.map((p) => (
                  <ProductCard key={p.id} p={p} locale={locale} />
                ))}
              </div>
            )}
          </section>
        ))}

        {/* All gift boxes grid */}
        <section className="pt-12 border-t border-brand-gold/20">
          <div className="text-center mb-10">
            <h2 className="display text-2xl sm:text-3xl text-brand-green">
              {t("gifts.allTitle")}
            </h2>
            <p className="mt-2 text-ink-500">{t("gifts.allSubtitle")}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allGifts.map((p) => (
              <ProductCard key={p.id} p={p} locale={locale} />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}