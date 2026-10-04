"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductMeta } from "@/components/product/ProductMeta";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductAddToCart } from "@/components/product/ProductAddToCart";
import {
  ProductShare,
  ProductDeliveryEta,
  BackInStockNotify,
  CompareToggle,
  FrequentlyBoughtTogether,
} from "@/components/product/ProductExtras";
import { categories } from "@/data/categories";
import { getProductBySlug, relatedProducts } from "@/lib/products";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { addReview } from "@/lib/admin/reviews-store";

export default function ProductPage() {
  const params = useParams<{ locale: Locale; slug: string }>();
  const locale = params.locale;
  const t = makeT(getDictionary(locale));
  const p = getProductBySlug(params.slug);
  const [reviewSent, setReviewSent] = useState(false);

  if (!p) {
    return (
      <Container className="py-20 text-center">
        <h1 className="display text-3xl text-brand-green">Product not found</h1>
        <Link href={`/${locale}/shop`} className="mt-4 inline-block text-brand-red underline">
          {t("nav.shop")}
        </Link>
      </Container>
    );
  }

  const cat = categories.find((c) => c.slug === p.category);
  const catName = cat ? (locale === "fa" ? cat.nameFa : cat.nameEn) : "";
  const productName = locale === "fa" ? p.nameFa : p.nameEn;
  const longDesc = locale === "fa" ? p.longDescFa : p.longDescEn;
  const related = relatedProducts(p, 4);

  return (
    <div className="py-6 sm:py-10 pb-32 md:pb-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[
            { href: `/${locale}/shop`, label: t("nav.shop") },
            { href: `/${locale}/category/${p.category}`, label: catName },
            { href: `/${locale}/product/${p.slug}`, label: productName },
          ]}
        />

        <div className="mt-6 grid lg:grid-cols-2 gap-8 lg:gap-12">
          <ProductGallery p={p} locale={locale} />

          <div>
            <h1 className="display text-3xl sm:text-4xl text-brand-green leading-tight">
              {productName}
            </h1>
            {p.reviewCount > 0 && (
              <div className="mt-3 flex items-center gap-3 text-sm text-ink-500">
                <StarRating value={p.rating} size={16} />
                <span>
                  {p.rating.toFixed(1)} · {p.reviewCount} {t("product.reviews")}
                </span>
              </div>
            )}
            <p className="mt-4 text-ink-700 leading-7">
              {locale === "fa" ? p.shortDescFa : p.shortDescEn}
            </p>

            <ProductAddToCart p={p} locale={locale} />
            <ProductDeliveryEta locale={locale} />
            <div className="mt-4 flex flex-wrap gap-2">
              <CompareToggle productId={p.id} locale={locale} />
            </div>
            <ProductShare
              locale={locale}
              slug={p.slug}
              name={locale === "fa" ? p.nameFa : p.nameEn}
            />
            {p.variants.every((v) => v.stock === "out") && (
              <BackInStockNotify locale={locale} />
            )}
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <ProductMeta p={p} locale={locale} t={t} />

          {p.carpet && (
            <div className="rounded-2xl bg-brand-green text-white p-5">
              <h3 className="display text-lg text-brand-goldText mb-4">
                {t("product.carpetSpecs")}
              </h3>
              <dl className="grid sm:grid-cols-2 gap-4 text-sm">
                <Meta label={t("product.dimensions")} value={p.carpet.dimensions} />
                <Meta
                  label={t("product.materials")}
                  value={locale === "fa" ? p.carpet.materialsFa : p.carpet.materialsEn}
                />
                <Meta label={t("product.knotDensity")} value={p.carpet.knotDensity} />
                <Meta
                  label={t("product.certificate")}
                  value={locale === "fa" ? p.carpet.certificateFa : p.carpet.certificateEn}
                />
              </dl>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-brand-gold/20 p-5 sm:p-6">
          <h3 className="display text-lg text-brand-green mb-3">{t("product.tabDesc")}</h3>
          <p className="text-sm text-ink-700 leading-7">{longDesc}</p>
        </div>

        <section className="mt-14">
          <h2 className="display text-2xl text-brand-green mb-6">
            {t("product.reviewsTitle")}
          </h2>
          <p className="text-center py-8 text-ink-500 text-sm">{t("reviews.empty")}</p>
          {reviewSent ? (
            <div className="rounded-xl bg-brand-green/5 border border-brand-green/25 p-4 text-brand-green text-sm text-center max-w-2xl">
              {t("review.success")}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                try {
                  const fd = new FormData(e.currentTarget);
                  addReview({
                    productId: p.id,
                    productName: locale === "fa" ? p.nameFa : p.nameEn,
                    author: String(fd.get("author") || "Anonymous"),
                    rating: Number(fd.get("rating") || 5),
                    body: String(fd.get("body") || ""),
                  });
                } catch { /* ignore */ }
                setReviewSent(true);
              }}
              className="bg-white border border-brand-gold/20 rounded-2xl p-6 space-y-4 max-w-2xl"
            >
              <input
                type="text"
                required
                placeholder={t("review.namePlaceholder")}
                className="w-full px-4 py-3 rounded-xl border border-brand-gold/30 bg-brand-cream text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder={t("review.textPlaceholder")}
                className="w-full px-4 py-3 rounded-xl border border-brand-gold/30 bg-brand-cream text-sm"
              />
              <Button type="submit" variant="primary">
                {t("review.submit")}
              </Button>
            </form>
          )}
        </section>

        <FrequentlyBoughtTogether p={p} locale={locale} />

        <section className="mt-16">
          <h2 className="display text-2xl text-brand-green mb-6">{t("product.related")}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} p={r} locale={locale} />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-white/60 text-xs">{label}</dt>
      <dd className="text-white mt-1">{value}</dd>
    </div>
  );
}