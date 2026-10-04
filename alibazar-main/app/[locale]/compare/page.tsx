"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { getAllProducts } from "@/lib/products";
import { loadCompare, clearCompare, toggleCompare } from "@/lib/compare";
import { formatToman } from "@/lib/format";
import { useT } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/types";

export default function ComparePage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(loadCompare());
  }, []);

  const products = getAllProducts().filter((p) => ids.includes(p.id));

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/compare`, label: locale === "fa" ? "مقایسه" : "Compare" }]}
        />
        <div className="mt-4 mb-8 flex flex-wrap items-center justify-between gap-3">
          <h1 className="display text-3xl text-brand-green">
            {locale === "fa" ? "مقایسه کالاها" : "Compare products"}
          </h1>
          {ids.length > 0 && (
            <button
              type="button"
              className="text-sm text-brand-red underline"
              onClick={() => {
                clearCompare();
                setIds([]);
              }}
            >
              {locale === "fa" ? "پاک کردن" : "Clear"}
            </button>
          )}
        </div>

        {products.length === 0 ? (
          <p className="text-ink-500 text-sm">
            {locale === "fa"
              ? "هنوز کالایی برای مقایسه انتخاب نشده. از صفحه محصول «مقایسه» را بزنید."
              : "No products selected. Use Compare on a product page."}
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-brand-gold/20 bg-white">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="border-b border-brand-gold/15">
                  <th className="p-3 text-start text-ink-500 font-medium">
                    {locale === "fa" ? "ویژگی" : "Feature"}
                  </th>
                  {products.map((p) => (
                    <th key={p.id} className="p-3 text-start">
                      <Link
                        href={`/${locale}/product/${p.slug}`}
                        className="text-brand-green font-semibold hover:underline"
                      >
                        {locale === "fa" ? p.nameFa : p.nameEn}
                      </Link>
                      <button
                        type="button"
                        className="block mt-1 text-xs text-ink-500"
                        onClick={() => setIds(toggleCompare(p.id))}
                      >
                        {locale === "fa" ? "حذف" : "Remove"}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-brand-gold/10">
                  <td className="p-3 text-ink-500">{locale === "fa" ? "قیمت از" : "Price from"}</td>
                  {products.map((p) => {
                    const min = Math.min(...p.variants.map((v) => v.priceToman));
                    return (
                      <td key={p.id} className="p-3 font-semibold text-brand-red">
                        {formatToman(min, locale, t("product.toman"))}
                      </td>
                    );
                  })}
                </tr>
                <tr className="border-b border-brand-gold/10">
                  <td className="p-3 text-ink-500">{locale === "fa" ? "اندازه‌ها" : "Sizes"}</td>
                  {products.map((p) => (
                    <td key={p.id} className="p-3">
                      {p.variants
                        .map((v) => (locale === "fa" ? v.labelFa : v.labelEn))
                        .join("، ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-ink-500">{locale === "fa" ? "موجودی" : "Stock"}</td>
                  {products.map((p) => {
                    const anyIn = p.variants.some((v) => v.stock !== "out");
                    return (
                      <td key={p.id} className="p-3">
                        {anyIn
                          ? locale === "fa"
                            ? "موجود"
                            : "In stock"
                          : locale === "fa"
                            ? "ناموجود"
                            : "Out of stock"}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8">
          <ButtonLink href={`/${locale}/shop`} variant="secondary" size="md">
            {locale === "fa" ? "بازگشت به فروشگاه" : "Back to shop"}
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
