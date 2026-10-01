"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteProduct,
  emptyProduct,
  getCatalogProducts,
  saveProduct,
} from "@/lib/admin/catalog";
import { categories } from "@/data/categories";
import type { Locale, Product } from "@/lib/types";

export default function AdminProductsPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [list, setList] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);

  const refresh = () => setList(getCatalogProducts());

  useEffect(() => {
    refresh();
  }, []);

  const save = () => {
    if (!editing) return;
    saveProduct(editing);
    setEditing(null);
    refresh();
  };

  return (
    <AdminShell locale={locale}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="display text-3xl text-brand-green">
          {locale === "fa" ? "محصولات" : "Products"}
        </h1>
        <button
          type="button"
          className="min-h-[44px] px-5 rounded-full bg-brand-red text-white text-sm font-semibold"
          onClick={() => setEditing(emptyProduct())}
        >
          {locale === "fa" ? "افزودن محصول" : "Add product"}
        </button>
      </div>

      <div className="rounded-2xl bg-white border border-brand-gold/20 overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-brand-gold/15 text-ink-500 text-start">
              <th className="p-3 text-start">{locale === "fa" ? "نام" : "Name"}</th>
              <th className="p-3 text-start">{locale === "fa" ? "دسته" : "Category"}</th>
              <th className="p-3 text-start">{locale === "fa" ? "قیمت از" : "From"}</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {list.map((p) => {
              const min = Math.min(...p.variants.map((v) => v.priceToman));
              return (
                <tr key={p.id} className="border-b border-brand-gold/10">
                  <td className="p-3 font-medium">
                    {locale === "fa" ? p.nameFa : p.nameEn}
                  </td>
                  <td className="p-3 text-ink-500">{p.category}</td>
                  <td className="p-3 tabular-nums">{min.toLocaleString()}</td>
                  <td className="p-3 text-end space-x-2 rtl:space-x-reverse">
                    <button
                      type="button"
                      className="text-brand-green underline text-xs"
                      onClick={() => setEditing({ ...p, variants: p.variants.map((v) => ({ ...v })) })}
                    >
                      {locale === "fa" ? "ویرایش" : "Edit"}
                    </button>
                    <button
                      type="button"
                      className="text-brand-red underline text-xs"
                      onClick={() => {
                        if (confirm(locale === "fa" ? "حذف شود؟" : "Delete?")) {
                          deleteProduct(p.id);
                          refresh();
                        }
                      }}
                    >
                      {locale === "fa" ? "حذف" : "Delete"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 space-y-3">
            <h2 className="display text-xl text-brand-green">
              {locale === "fa" ? "ویرایش محصول" : "Edit product"}
            </h2>
            <Field label={locale === "fa" ? "نام فارسی" : "Name FA"}>
              <input
                className="input-base"
                value={editing.nameFa}
                onChange={(e) => setEditing({ ...editing, nameFa: e.target.value })}
              />
            </Field>
            <Field label={locale === "fa" ? "نام انگلیسی" : "Name EN"}>
              <input
                className="input-base"
                value={editing.nameEn}
                onChange={(e) => setEditing({ ...editing, nameEn: e.target.value })}
              />
            </Field>
            <Field label="Slug">
              <input
                className="input-base"
                dir="ltr"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              />
            </Field>
            <Field label={locale === "fa" ? "دسته" : "Category"}>
              <select
                className="input-base"
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as Product["category"] })
                }
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {locale === "fa" ? c.nameFa : c.nameEn}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={locale === "fa" ? "توضیح کوتاه FA" : "Short FA"}>
              <textarea
                className="input-base min-h-[72px]"
                value={editing.shortDescFa}
                onChange={(e) => setEditing({ ...editing, shortDescFa: e.target.value })}
              />
            </Field>
            <Field label={locale === "fa" ? "قیمت اولین متغیر (تومان)" : "First variant price"}>
              <input
                type="number"
                className="input-base"
                value={editing.variants[0]?.priceToman ?? 0}
                onChange={(e) => {
                  const variants = [...editing.variants];
                  if (variants[0]) variants[0] = { ...variants[0], priceToman: +e.target.value };
                  setEditing({ ...editing, variants });
                }}
              />
            </Field>
            <Field label={locale === "fa" ? "موجودی اولین متغیر" : "First variant stock"}>
              <select
                className="input-base"
                value={editing.variants[0]?.stock ?? "in"}
                onChange={(e) => {
                  const variants = [...editing.variants];
                  if (variants[0])
                    variants[0] = {
                      ...variants[0],
                      stock: e.target.value as "in" | "low" | "out",
                    };
                  setEditing({ ...editing, variants });
                }}
              >
                <option value="in">in</option>
                <option value="low">low</option>
                <option value="out">out</option>
              </select>
            </Field>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                className="flex-1 min-h-[48px] rounded-full bg-brand-red text-white font-semibold"
                onClick={save}
              >
                {locale === "fa" ? "ذخیره" : "Save"}
              </button>
              <button
                type="button"
                className="flex-1 min-h-[48px] rounded-full border border-brand-green text-brand-green"
                onClick={() => setEditing(null)}
              >
                {locale === "fa" ? "انصراف" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium text-brand-green space-y-1">
      <span>{label}</span>
      {children}
    </label>
  );
}
