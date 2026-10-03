"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountTabs } from "@/components/account/AccountTabs";
import { ProductCard } from "@/components/product/ProductCard";
import { useT } from "@/components/i18n/LanguageProvider";
import { useWishlist } from "@/lib/wishlist/WishlistProvider";
import { getAllProducts } from "@/lib/products";
import type { Locale } from "@/lib/types";

export default function WishlistPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const t = useT();
  const wishlist = useWishlist();
  const items = getAllProducts().filter((p) => wishlist.ids.includes(p.id));

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/account/wishlist`, label: t("account.wishlist") }]}
        />
        <h1 className="display text-3xl sm:text-4xl text-brand-green mt-4 mb-8">
          {t("account.wishlist")}
        </h1>
        <AccountTabs locale={locale} />

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-brand-green font-medium mb-2">{t("account.wishlistEmpty")}</p>
            <p className="text-ink-500 text-sm mb-6 max-w-sm mx-auto">{t("account.wishlistEmptyHint")}</p>
            <Link
              href={`/${locale}/shop`}
              className="inline-block rounded-full bg-brand-red text-white hover:bg-brand-redDark px-8 py-3 font-semibold hover:bg-brand-greenDeep transition"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} p={p} locale={locale} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}