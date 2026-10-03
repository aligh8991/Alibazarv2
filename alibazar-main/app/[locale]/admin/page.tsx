"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getCatalogProducts } from "@/lib/admin/catalog";
import { getAllOrders } from "@/lib/orders/storage";
import { getReviews } from "@/lib/admin/reviews-store";
import { getJournalPosts } from "@/lib/admin/journal-store";
import type { Locale } from "@/lib/types";

export default function AdminDashboard() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [stats, setStats] = useState({ products: 0, orders: 0, pendingReviews: 0, journal: 0, lowStock: 0 });

  useEffect(() => {
    const products = getCatalogProducts();
    setStats({
      products: products.length,
      orders: getAllOrders().length,
      pendingReviews: getReviews().filter((r) => r.status === "pending").length,
      journal: getJournalPosts().length,
      lowStock: products.filter((p) =>
        p.variants.some((v) => v.stock === "low" || v.stock === "out")
      ).length,
    });
  }, []);

  const cards = [
    { href: `/${locale}/admin/products`, n: stats.products, fa: "محصولات", en: "Products" },
    { href: `/${locale}/admin/orders`, n: stats.orders, fa: "سفارش‌ها", en: "Orders" },
    { href: `/${locale}/admin/reviews`, n: stats.pendingReviews, fa: "نظرات در انتظار", en: "Pending reviews" },
    { href: `/${locale}/admin/journal`, n: stats.journal, fa: "مطالب مجله", en: "Journal posts" },
    { href: `/${locale}/admin/products`, n: stats.lowStock, fa: "موجودی کم", en: "Low stock" },
  ];

  return (
    <AdminShell locale={locale}>
      <h1 className="display text-3xl text-brand-green mb-6">
        {locale === "fa" ? "داشبورد" : "Dashboard"}
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-2xl bg-white border border-brand-gold/20 p-5 hover:border-brand-gold/40 transition"
          >
            <div className="text-3xl font-bold text-brand-red">{c.n}</div>
            <div className="text-sm text-ink-500 mt-1">{locale === "fa" ? c.fa : c.en}</div>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-ink-500 max-w-xl">
        {locale === "fa"
          ? "این پنل فعلاً روی همین مرورگر (localStorage) کار می‌کند. برای فروش واقعی بعداً به پایگاه‌داده و درگاه متصل می‌شود."
          : "This admin panel stores data in this browser (localStorage). Connect a database and payment gateway before real sales."}
      </p>
    </AdminShell>
  );
}
