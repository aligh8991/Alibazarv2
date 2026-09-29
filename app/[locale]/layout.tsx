import { notFound } from "next/navigation";
import { locales, dir, getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { CartProvider } from "@/lib/cart/CartProvider";
import { WishlistProvider } from "@/lib/wishlist/WishlistProvider";
import { AnnouncementBar } from "@/components/ui/AnnouncementBar";
import { BackToTop } from "@/components/layout/BackToTop";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { MiniCart } from "@/components/cart/MiniCart";
import { LocaleHtmlAttributes } from "@/components/i18n/LocaleHtmlAttributes";

export function generateStaticParams() {
  return locales.map((l) => ({ locale: l }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) return {};
  const t = makeT(getDictionary(rawLocale as Locale));
  return {
    title: {
      default: `علی‌بازار — ${t("nav.shop")}`,
      template: `%s | علی‌بازار`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const direction = dir(locale);

  return (
    <LocaleHtmlAttributes locale={locale} dir={direction}>
      <div className="min-h-screen flex flex-col bg-brand-cream" dir={direction} lang={locale}>
        <LanguageProvider locale={locale}>
          <CartProvider>
            <WishlistProvider>
              <AnnouncementBar />
              <Header locale={locale} />
              <main className="flex-1">{children}</main>
              <Footer locale={locale} />
              <BottomNav locale={locale} />
              <BackToTop />
              <MiniCart locale={locale} />
            </WishlistProvider>
          </CartProvider>
        </LanguageProvider>
      </div>
    </LocaleHtmlAttributes>
  );
}
