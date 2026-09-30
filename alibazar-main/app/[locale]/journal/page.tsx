import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { articles } from "@/data/journal";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function JournalPage({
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
          items={[{ href: `/${locale}/journal`, label: t("nav.journal") }]}
        />

        <header className="mt-4 mb-10">
          <h1 className="display text-3xl sm:text-5xl text-brand-green">
            {t("journal.title")}
          </h1>
          <p className="mt-3 text-ink-500 max-w-2xl leading-7">
            {t("journal.subtitle")}
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/${locale}/journal/${a.slug}`}
              className="group flex flex-col rounded-2xl bg-white border border-brand-gold/20 overflow-hidden shadow-card hover:shadow-cardHover transition"
            >
              <div className="relative aspect-[16/9] bg-brand-creamDark pattern-bg">
                <div className="absolute inset-0 grid place-items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40">
                    {locale === "fa" ? a.categoryFa : a.categoryEn}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-[11px] text-ink-500 uppercase tracking-wider">
                  <span>{locale === "fa" ? a.categoryFa : a.categoryEn}</span>
                  <span className="text-brand-gold">·</span>
                  <span>
                    {a.readMinutes} {locale === "fa" ? "دقیقه" : "min"}
                  </span>
                </div>

                <h2 className="mt-3 display text-lg text-brand-green leading-snug line-clamp-2 group-hover:text-brand-greenSoft transition">
                  {locale === "fa" ? a.titleFa : a.titleEn}
                </h2>

                <p className="mt-3 text-sm text-ink-500 leading-6 line-clamp-3 flex-1">
                  {locale === "fa" ? a.excerptFa : a.excerptEn}
                </p>

                <div className="mt-4 pt-4 border-t border-brand-gold/15 flex items-center justify-between text-xs">
                  <span className="text-ink-500">
                    {new Date(a.date).toLocaleDateString(
                      locale === "fa" ? "fa-IR" : "en-US"
                    )}
                  </span>
                  <span className="text-brand-red font-medium group-hover:ltr:translate-x-1 rtl:group-hover:-translate-x-1 transition inline-block">
                    {t("journal.readMore")} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}