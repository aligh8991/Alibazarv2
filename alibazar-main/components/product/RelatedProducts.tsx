import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { relatedProducts } from "@/lib/products";
import type { Locale, Product } from "@/lib/types";
import { Container } from "@/components/ui/Container";

export function RelatedProducts({
  product,
  locale,
  title,
}: {
  product: Product;
  locale: Locale;
  title: string;
}) {
  const related = relatedProducts(product, 4);
  if (related.length === 0) return null;
  return (
    <section className="py-12 border-t border-brand-gold/15 bg-brand-creamDark/30">
      <Container>
        <h2 className="display-home text-xl sm:text-2xl font-bold text-brand-green mb-6">
          {title}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} p={p} locale={locale} />
          ))}
        </div>
      </Container>
    </section>
  );
}
