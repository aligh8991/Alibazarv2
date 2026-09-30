"use client";
import Link from "next/link";
import { useState } from "react";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/formatVariant";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { minPrice, stockStatus } from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import { useWishlist } from "@/lib/wishlist/WishlistProvider";
import type { Locale, Product } from "@/lib/types";

export function ProductCard({ p, locale }: { p: Product; locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const wishlist = useWishlist();
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const [added, setAdded] = useState(false);
  const wished = wishlist.has(p.id);

  const stock = stockStatus(p);
  const dotClass =
    stock === "in" ? "bg-brand-green"
    : stock === "low" ? "bg-brand-goldText"
    : "bg-ink-300";
  const stockLabel =
    stock === "in" ? t("product.inStock")
    : stock === "low" ? t("product.lowStock")
    : t("product.outOfStock");

  const badgeLabel =
    p.badge === "sale" ? t("product.sale")
    : p.badge === "new" ? t("product.new")
    : p.badge === "premium" ? t("product.premium")
    : null;

  const price = minPrice(p);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const firstVariant = p.variants[0];
    if (firstVariant.stock === "out") return;
    cart.add({ productId: p.id, variantLabel: firstVariant.label });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    wishlist.toggle(p.id);
  };

  return (
    <Link
      href={`/${locale}/product/${p.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-brand-gold/15 shadow-card hover:shadow-cardHover transition overflow-hidden"
    >
      <div className="relative aspect-square bg-brand-creamDark pattern-bg">
        <div className="absolute inset-0 grid place-items-center">
          <span className="display text-3xl text-brand-green/25">
            {name.split(" ")[0]}
          </span>
        </div>

        {badgeLabel && (
          <div className="absolute top-3 ltr:left-3 rtl:right-3">
            <Badge tone={p.badge === "premium" ? "gold" : p.badge === "new" ? "green" : "red"}>
              {badgeLabel}
            </Badge>
          </div>
        )}

        <button
          aria-label={t("product.wishlistAdd")}
          onClick={handleWish}
          className="absolute top-2.5 ltr:right-2.5 rtl:left-2.5 w-9 h-9 grid place-items-center rounded-full bg-white/90 backdrop-blur border border-brand-gold/30 hover:bg-white transition"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wished ? "#8B1A1A" : "none"}
            stroke={wished ? "#8B1A1A" : "#16301F"}
            strokeWidth="1.8"
          >
            <path
              d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          onClick={handleAdd}
          className={`absolute bottom-2.5 inset-x-2.5 py-2.5 rounded-full text-xs font-semibold text-white transition
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            ${added ? "bg-brand-green" : "bg-brand-red hover:bg-brand-redDark"}`}
        >
          {added ? t("product.added") : t("product.addToCart")}
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-ink-500">
          <StarRating value={p.rating} />
          <span>({p.reviewCount})</span>
        </div>

        <h3 className="mt-2 font-medium text-ink-900 line-clamp-2 min-h-[2.75rem]">
          {name}
        </h3>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.variants.slice(0, 2).map((v) => (
            <span
              key={v.label}
              className="text-[10px] px-2 py-0.5 rounded-full bg-brand-creamDark text-ink-700"
            >
              {formatVariantLabel(v.label, locale)}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-3 flex items-end justify-between">
          <div>
            <div className="text-[11px] text-ink-500">{t("product.from")}</div>
            <div className="text-base font-bold text-brand-red">
              {formatToman(price, locale, t("product.toman"))}
            </div>
          </div>
          <span
            className="flex items-center gap-1.5 text-[11px] text-ink-500"
            aria-label={stockLabel}
            title={stockLabel}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
            {stock === "in" ? null : stockLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}