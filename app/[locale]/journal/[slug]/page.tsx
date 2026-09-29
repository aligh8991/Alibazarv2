import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { articles, getArticleBySlug } from "@/data/journal";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const title = locale === "fa" ? article.titleFa : article.titleEn;
  const desc = locale === "fa" ? article.excerptFa : article.excerptEn;
  return {
    title: `${title} — AliBazar`,
    description: desc,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const t = makeT(getDictionary(locale));
  const title = locale === "fa" ? article.titleFa : article.titleEn;
  const paragraphs = locale === "fa" ? article.paragraphsFa : article.paragraphsEn;
  const category = locale === "fa" ? article.categoryFa : article.categoryEn;

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[
            { href: `/${locale}/journal`, label: t("nav.journal") },
            { href: `/${locale}/journal/${article.slug}`, label: title },
          ]}
        />

        <article className="mt-6 max-w-2xl mx-auto">
          <header className="mb-10">
            <div className="flex items-center gap-3 text-xs text-ink-500 uppercase tracking-wider">
              <span>{category}</span>
              <span className="text-brand-gold">·</span>
              <span>
                {article.readMinutes} {locale === "fa" ? "دقیقه مطالعه" : "min read"}
              </span>
            </div>

            <h1 className="mt-4 display text-3xl sm:text-4xl lg:text-5xl text-brand-green leading-tight">
              {title}
            </h1>

            <p className="mt-4 text-ink-500">
              {new Date(article.date).toLocaleDateString(
                locale === "fa" ? "fa-IR" : "en-US",
                { year: "numeric", month: "long", day: "numeric" }
              )}
            </p>
          </header>

          <div className="aspect-[16/9] rounded-2xl bg-brand-creamDark pattern-bg mb-10" />

          <div className="space-y-5 text-ink-700 leading-8 text-[15px] sm:text-base">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <footer className="mt-14 pt-8 border-t border-brand-gold/20 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}/journal`}
              className="text-sm text-brand-red hover:text-brand-redDark underline underline-offset-4"
            >
              ← {t("journal.backToJournal")}
            </Link>
            <Link
              href={`/${locale}/shop`}
              className="text-sm px-5 py-2.5 rounded-full bg-brand-green text-white font-medium hover:bg-brand-greenSoft transition"
            >
              {t("journal.shopNow")}
            </Link>
          </footer>
        </article>
      </Container>
    </div>
  );
}