"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { useCart } from "@/lib/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { useT } from "@/components/i18n/LanguageProvider";
import { frequentlyBoughtTogether } from "@/lib/products-together";
import { estimateDeliveryLabel } from "@/lib/shippingEta";
import { loadCompare, toggleCompare } from "@/lib/compare";
import { formatToman } from "@/lib/format";
import type { Locale, Product } from "@/lib/types";

export function ProductShare({ locale, slug, name }: { locale: Locale; slug: string; name: string }) {
  const t = useT();
  const { toast } = useToast();
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(typeof window !== "undefined" ? window.location.href : "");
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url || `/${locale}/product/${slug}`);
      toast(locale === "fa" ? "لینک کپی شد" : "Link copied");
    } catch {
      toast(locale === "fa" ? "کپی ناموفق بود" : "Copy failed");
    }
  };

  const wa = `https://wa.me/?text=${encodeURIComponent(`${name}\n${url || ""}`)}`;

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      <button
        type="button"
        onClick={copy}
        className="min-h-[44px] px-4 rounded-full border border-brand-gold/40 text-sm text-brand-green hover:bg-brand-creamDark transition"
      >
        {locale === "fa" ? "کپی لینک" : "Copy link"}
      </button>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] px-4 rounded-full border border-brand-gold/40 text-sm text-brand-green hover:bg-brand-creamDark transition inline-flex items-center"
      >
        {locale === "fa" ? "اشتراک در واتساپ" : "Share on WhatsApp"}
      </a>
    </div>
  );
}

export function ProductDeliveryEta({ locale }: { locale: Locale }) {
  return (
    <p className="mt-3 text-sm text-ink-500 flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M3 11h18M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
      </svg>
      {estimateDeliveryLabel(locale)}
    </p>
  );
}

export function BackInStockNotify({ locale }: { locale: Locale }) {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  if (sent) {
    return (
      <p className="mt-3 text-sm text-brand-green">
        {locale === "fa"
          ? "✓ درخواست ثبت شد. هنگام موجود شدن اطلاع می‌دهیم."
          : "✓ Request saved. We’ll notify you when it’s back."}
      </p>
    );
  }

  return (
    <form
      className="mt-4 flex flex-col sm:flex-row gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        toast(locale === "fa" ? "درخواست موجود شدن ثبت شد" : "Back-in-stock request saved");
      }}
    >
      <input
        type="tel"
        inputMode="numeric"
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={locale === "fa" ? "موبایل یا واتساپ" : "Mobile or WhatsApp"}
        className="input-base min-h-[44px] flex-1"
      />
      <Button type="submit" variant="secondary" size="md" className="min-h-[44px]">
        {locale === "fa" ? "خبرم کن" : "Notify me"}
      </Button>
    </form>
  );
}

export function CompareToggle({ productId, locale }: { productId: string; locale: Locale }) {
  const [ids, setIds] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setIds(loadCompare());
  }, []);

  const active = ids.includes(productId);

  return (
    <button
      type="button"
      onClick={() => {
        const next = toggleCompare(productId);
        setIds(next);
        if (!active && next.length >= 3 && !next.includes(productId)) {
          toast(locale === "fa" ? "حداکثر ۳ کالا برای مقایسه" : "Max 3 products to compare");
        }
      }}
      className={`min-h-[44px] px-4 rounded-full border text-sm transition ${
        active
          ? "border-brand-green bg-brand-green text-brand-goldText"
          : "border-brand-gold/40 text-brand-green hover:bg-brand-creamDark"
      }`}
    >
      {active
        ? locale === "fa"
          ? "در مقایسه"
          : "In compare"
        : locale === "fa"
          ? "مقایسه"
          : "Compare"}
      {ids.length > 0 && ` (${ids.length}/3)`}
    </button>
  );
}

export function FrequentlyBoughtTogether({ p, locale }: { p: Product; locale: Locale }) {
  const items = frequentlyBoughtTogether(p, 2);
  const cart = useCart();
  const { toast } = useToast();
  const t = useT();

  if (items.length === 0) return null;

  const addAll = () => {
    const all = [p, ...items];
    all.forEach((prod) => {
      const v = prod.variants.find((x) => x.stock !== "out") ?? prod.variants[0];
      if (!v || v.stock === "out") return;
      cart.add({
        productId: prod.id,
        slug: prod.slug,
        variantLabel: v.label,
        priceToman: v.priceToman,
        nameFa: prod.nameFa,
        nameEn: prod.nameEn,
        image: prod.images[0] ?? "",
      });
    });
    toast(locale === "fa" ? "همه به سبد اضافه شدند" : "All added to cart", {
      actionLabel: t("nav.cart"),
      onAction: () => cart.openCart(),
    });
  };

  const total =
    ([p, ...items] as Product[]).reduce((s, prod) => {
      const v = prod.variants.find((x) => x.stock !== "out") ?? prod.variants[0];
      return s + (v?.priceToman ?? 0);
    }, 0);

  return (
    <section className="mt-12 rounded-2xl border border-brand-gold/20 bg-white p-5 sm:p-6">
      <h2 className="display text-xl text-brand-green mb-4">
        {locale === "fa" ? "معمولاً با هم خریداری می‌شوند" : "Frequently bought together"}
      </h2>
      <div className="grid sm:grid-cols-3 gap-4 items-start">
        {[p, ...items].map((prod) => (
          <div key={prod.id} className="text-sm">
            <Link href={`/${locale}/product/${prod.slug}`} className="font-medium text-ink-900 hover:text-brand-green">
              {locale === "fa" ? prod.nameFa : prod.nameEn}
            </Link>
            <div className="text-brand-red font-semibold mt-1">
              {formatToman(
                (prod.variants.find((x) => x.stock !== "out") ?? prod.variants[0]).priceToman,
                locale,
                t("product.toman")
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="text-sm text-ink-500">
          {locale === "fa" ? "جمع:" : "Total:"}{" "}
          <strong className="text-brand-red">{formatToman(total, locale, t("product.toman"))}</strong>
        </span>
        <Button type="button" variant="primary" size="md" onClick={addAll}>
          {locale === "fa" ? "افزودن همه به سبد" : "Add all to cart"}
        </Button>
      </div>
    </section>
  );
}
