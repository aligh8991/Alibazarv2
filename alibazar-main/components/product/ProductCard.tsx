"use client";
import Link from "next/link";
import { useState } from "react";
import { formatToman } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { minPrice, stockStatus } from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import { useWishlist } from "@/lib/wishlist/WishlistProvider";
import { CategoryIcon } from "@/components/ui/CategoryIcons";
import type { Locale, Product } from "@/lib/types";
import { QuickAddSheet } from "@/components/product/QuickAddSheet";
import { ProductImage } from "@/components/ui/ProductImage";

export function ProductCard({ p, locale }: { p: Product; locale: Locale }) {
  const t = useT();
  const wishlist = useWishlist();
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const [added, setAdded] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const wished = wishlist.has(p.id);

  const stock = stockStatus(p);
  const stockLabel =
    stock === "in"
      ? t("product.inStock")
      : stock === "low"
        ? t("product.lowStock")
        : t("product.outOfStock");

  const effectiveBadge =
    p.badge ??
    (p.isBestSeller ? "bestseller" : p.isNew ? "new" : undefined);

  const badgeLabel =
    effectiveBadge === "sale"
      ? t("product.sale")
      : effectiveBadge === "new"
        ? t("product.new")
        : effectiveBadge === "premium"
          ? t("product.premium")
          : effectiveBadge === "bestseller"
            ? t("product.bestseller")
            : null;

  const badgeTone =
    effectiveBadge === "premium"
      ? "gold"
      : effectiveBadge === "new"
        ? "green"
        : effectiveBadge === "bestseller"
          ? "gold"
          : "red";

  const price = minPrice(p);
  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (stock === "out") return;
    setSheetOpen(true);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    wishlist.toggle(p.id);
  };

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-brand-gold/15 shadow-card hover:shadow-cardHover hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      <div className="relative aspect-square bg-gradient-to-br from-brand-cream to-brand-creamDark overflow-hidden">
        <Link
          href={`/${locale}/product/${p.slug}`}
          className="absolute inset-0 grid place-items-center focus-visible:outline-none"
          aria-label={name}
        >
          {p.images[0] ? (
            <ProductImage
              src={p.images[0]}
              alt={name}
              className="absolute inset-0"
              imgClassName="transition duration-500 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-brand-green/30">
              <CategoryIcon name={p.category} className="w-12 h-12 opacity-60" />
              <span className="display text-lg opacity-50">{name}</span>
            </div>
          )}
        </Link>

        {badgeLabel && (
          <div className="absolute top-3 start-3 z-10 pointer-events-none">
            <Badge tone={badgeTone as "gold" | "green" | "red"}>{badgeLabel}</Badge>
          </div>
        )}

        <button
          type="button"
          aria-label={t("product.wishlistAdd")}
          onClick={handleWish}
          className="absolute top-2.5 end-2.5 z-10 w-11 h-11 grid place-items-center rounded-full bg-white/90 backdrop-blur border border-brand-gold/30 hover:bg-white active:scale-95 transition duration-200"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wished ? "var(--brand-red)" : "none"}
            stroke={wished ? "var(--brand-red)" : "var(--brand-green)"}
            strokeWidth="1.8"
            aria-hidden
          >
            <path
              d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleAdd}
          disabled={stock === "out"}
          className={`absolute bottom-2.5 inset-x-2.5 z-10 min-h-[44px] py-2.5 rounded-full text-xs font-semibold transition duration-200 active:scale-[0.98]
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            ${added ? "bg-brand-green text-white" : "bg-brand-red text-white hover:bg-brand-redDark"}
            disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          {added ? t("product.added") : t("product.addToCart")}
        </button>
      </div>

      <div className="p-3.5 sm:p-4 flex flex-col flex-1 gap-0.5">
        <div className="flex items-center gap-1.5 text-xs text-ink-500 min-h-[1.25rem]">
          <StarRating value={p.reviewCount > 0 ? p.rating : 0} />
          <span className="tabular-nums">
            {p.reviewCount > 0 ? `(${p.reviewCount})` : locale === "fa" ? "(جدید)" : "(new)"}
          </span>
        </div>
        <Link href={`/${locale}/product/${p.slug}`} className="mt-1.5 block">
          <h3 className="font-medium text-ink-900 text-[13px] sm:text-sm leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-brand-green transition-colors duration-150">
            {name}
          </h3>
        </Link>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.variants.slice(0, 3).map((v) => (
            <span
              key={v.label}
              className="text-[10px] px-2 py-0.5 rounded-full bg-brand-creamDark text-ink-700 border border-brand-gold/10"
            >
              {locale === "fa" ? v.labelFa : v.labelEn}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <div>
            <div className="text-[11px] text-ink-500">{t("product.from")}</div>
            <div className="text-base font-bold text-brand-green tabular-nums">
              {formatToman(price, locale, t("product.toman"))}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-ink-500">
              <span>{t("product.trustShip")}</span>
              <span className="text-brand-gold/60">·</span>
              <span>{t("product.trustQuality")}</span>
            </div>
          </div>
          <span
            className={`text-[11px] font-medium shrink-0 ${
              stock === "in"
                ? "text-brand-green"
                : stock === "low"
                  ? "text-brand-goldDark"
                  : "text-ink-300"
            }`}
          >
            {stockLabel}
          </span>
        </div>
      </div>
      <QuickAddSheet
        p={p}
        locale={locale}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
      />
    </article>
  );
}
