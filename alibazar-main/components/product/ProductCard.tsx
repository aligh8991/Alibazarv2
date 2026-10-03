"use client";
import Link from "next/link";
import { useState } from "react";
import { formatToman } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { minPrice, stockStatus } from "@/lib/products";
import { useT } from "@/components/i18n/LanguageProvider";
import { useCart } from "@/lib/cart/CartProvider";
import { useWishlist } from "@/lib/wishlist/WishlistProvider";
import { useToast } from "@/components/ui/Toast";
import { CategoryIcon } from "@/components/ui/CategoryIcons";
import type { Locale, Product } from "@/lib/types";

export function ProductCard({ p, locale }: { p: Product; locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const wishlist = useWishlist();
  const { toast } = useToast();
  const name = locale === "fa" ? p.nameFa : p.nameEn;
  const [added, setAdded] = useState(false);
  const wished = wishlist.has(p.id);

  const stock = stockStatus(p);
  const stockLabel =
    stock === "in"
      ? t("product.inStock")
      : stock === "low"
        ? t("product.lowStock")
        : t("product.outOfStock");

  const badgeLabel =
    p.badge === "sale"
      ? t("product.sale")
      : p.badge === "new"
        ? t("product.new")
        : p.badge === "premium"
          ? t("product.premium")
          : null;

  const price = minPrice(p);
  const firstInStock = p.variants.find((v) => v.stock !== "out") ?? p.variants[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstInStock || firstInStock.stock === "out") return;
    cart.add({
      productId: p.id,
      slug: p.slug,
      variantLabel: firstInStock.label,
      priceToman: firstInStock.priceToman,
      nameFa: p.nameFa,
      nameEn: p.nameEn,
      image: p.images[0] ?? "",
    });
    setAdded(true);
    toast(t("product.added"), {
      actionLabel: t("nav.cart"),
      onAction: () => cart.openCart(),
      secondaryLabel: locale === "fa" ? "ادامه خرید" : "Continue shopping",
      onSecondary: () => {},
    });
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    wishlist.toggle(p.id);
  };

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-brand-gold/15 shadow-card hover:shadow-soft transition-all duration-200 overflow-hidden">
      {/* Image / pattern area — Link only the visual */}
      <div className="relative aspect-square bg-gradient-to-br from-brand-cream to-brand-creamDark">
        <Link
          href={`/${locale}/product/${p.slug}`}
          className="absolute inset-0 grid place-items-center focus-visible:outline-none"
          aria-label={name}
        >
          {p.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.images[0]}
              alt={name}
              className="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
              loading="lazy"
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
            <Badge
              tone={
                p.badge === "premium" ? "gold" : p.badge === "new" ? "green" : "red"
              }
            >
              {badgeLabel}
            </Badge>
          </div>
        )}

        {/* Wishlist — outside Link */}
        <button
          type="button"
          aria-label={t("product.wishlistAdd")}
          onClick={handleWish}
          className="absolute top-2.5 end-2.5 z-10 w-11 h-11 grid place-items-center rounded-full bg-white/90 backdrop-blur border border-brand-gold/30 hover:bg-white transition duration-200"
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

        {/* Quick-add — outside Link, primary green */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={stock === "out"}
          className={`absolute bottom-2.5 inset-x-2.5 z-10 min-h-[44px] py-2.5 rounded-full text-xs font-semibold transition duration-200
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            ${added ? "bg-brand-green text-white" : "bg-brand-red text-white hover:bg-brand-redDark"}
            disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          {added ? t("product.added") : t("product.addToCart")}
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        {/* Stars only when reviews exist */}
        {p.reviewCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <StarRating value={p.rating} />
            <span>({p.reviewCount})</span>
          </div>
        )}
        <Link href={`/${locale}/product/${p.slug}`} className="mt-2 block">
          <h3 className="font-medium text-ink-900 line-clamp-2 min-h-[2.75rem] hover:text-brand-green transition-colors duration-150">
            {name}
          </h3>
        </Link>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.variants.slice(0, 3).map((v) => (
            <span
              key={v.label}
              className="text-[10px] px-2 py-0.5 rounded-full bg-brand-creamDark text-ink-700"
            >
              {locale === "fa" ? v.labelFa : v.labelEn}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-3 flex items-end justify-between">
          <div>
            <div className="text-[11px] text-ink-500">{t("product.from")}</div>
            <div className="text-base font-bold text-brand-green">
              {formatToman(price, locale, t("product.toman"))}
            </div>
          </div>
          <span
            className={`text-[11px] font-medium ${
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
    </article>
  );
}
