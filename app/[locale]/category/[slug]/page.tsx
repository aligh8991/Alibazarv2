import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/lib/products";
import { getDictionary, makeT } from "@/lib/i18n";
import type { CategorySlug, Locale } from "@/lib/types";

export function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: CategorySlug }>;
}) {
  const { locale, slug } = await params;
  const cat = categories.find(c => c.slug === slug);
  if (!cat) return {};
  const name = locale === "fa" ? cat.nameFa : cat.nameEn;
  return { title: `${name} — AliBazar` };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: CategorySlug }>;
}) {
  const { locale, slug } = await params;
  const cat = categories.find(c => c.slug === slug);
  if (!cat) notFound();
  const t = makeT(getDictionary(locale));
  const items = getProductsByCategory(slug);
  const name = locale === "fa" ? cat.nameFa : cat.nameEn;

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs locale={locale} items={[
          { href: `/${locale}/shop`, label: t("nav.shop") },
          { href: `/${locale}/category/${slug}`, label: name },
        ]} />
        <header className="mt-4 mb-8">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">{name}</h1>
          <p className="mt-2 text-ink-500">{items.length} {t("shop.results")}</p>
        </header>

        {items.length === 0
          ? <EmptyState title={t("shop.emptyCategory")} subtitle={t("shop.emptyCategorySub")} />
          : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map(p => <ProductCard key={p.id} p={p} locale={locale} />)}
            </div>}
      </Container>
    </div>
  );
}