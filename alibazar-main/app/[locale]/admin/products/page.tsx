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
import { categoryLabel, stockLabel } from "@/lib/admin/labels";
import type { Locale, Product, ProductVariant } from "@/lib/types";

export default function AdminProductsPage() {
  const params = useParams<{ locale: Locale }>();
  const locale = params.locale;
  const [list, setList] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saveError, setSaveError] = useState("");

  const refresh = () => setList(getCatalogProducts());

  useEffect(() => {
    refresh();
  }, []);

  const save = () => {
    if (!editing) return;
    const name = (locale === "fa" ? editing.nameFa : editing.nameEn).trim();
    if (!editing.nameFa.trim() || !editing.nameEn.trim()) {
      setSaveError(locale === "fa" ? "نام فارسی و انگلیسی الزامی است" : "FA and EN names are required");
      return;
    }
    if (!editing.slug.trim()) {
      setSaveError(locale === "fa" ? "اسلاگ الزامی است" : "Slug is required");
      return;
    }
    if (!editing.variants.length) {
      setSaveError(locale === "fa" ? "حداقل یک تنوع لازم است" : "At least one variant is required");
      return;
    }
    for (const v of editing.variants) {
      if (!v.priceToman || v.priceToman <= 0) {
        setSaveError(locale === "fa" ? "قیمت هر تنوع باید بیشتر از صفر باشد" : "Each variant price must be > 0");
        return;
      }
    }
    setSaveError("");
    saveProduct(editing);
    setEditing(null);
    refresh();
  };

  const lowStock = list.filter((p) =>
    p.variants.some((v) => v.stock === "low" || v.stock === "out")
  );

  return (
    <AdminShell locale={locale}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="display text-3xl text-brand-green">
          {locale === "fa" ? "محصولات" : "Products"}
        </h1>
        <button
          type="button"
          className="min-h-[44px] px-5 rounded-full bg-brand-red text-white text-sm font-semibold"
          onClick={() => { setSaveError(""); setEditing(emptyProduct()); }}
        >
          {locale === "fa" ? "افزودن محصول" : "Add product"}
        </button>
      </div>

      {lowStock.length > 0 && (
        <div className="mb-4 rounded-xl border border-brand-red/30 bg-brand-red/5 p-3 text-sm text-brand-red">
          {locale === "fa"
            ? `⚠ ${lowStock.length} محصول با موجودی کم یا ناموجود`
            : `⚠ ${lowStock.length} product(s) low / out of stock`}
        </div>
      )}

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
                  <td className="p-3 text-ink-500">{categoryLabel(p.category, locale)}</td>
                  <td className="p-3 tabular-nums">
                    {min.toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}
                  </td>
                  <td className="p-3 text-end space-x-2 rtl:space-x-reverse">
                    <button
                      type="button"
                      className="text-brand-green underline text-xs"
                      onClick={() => {
                        setSaveError("");
                        setEditing({
                          ...p,
                          variants: p.variants.map((v) => ({ ...v })),
                        });
                      }}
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
            <Field label={locale === "fa" ? "اسلاگ (آدرس)" : "Slug"}>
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
                  setEditing({
                    ...editing,
                    category: e.target.value as Product["category"],
                  })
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
                className="input-base min-h-[64px]"
                value={editing.shortDescFa}
                onChange={(e) => setEditing({ ...editing, shortDescFa: e.target.value })}
              />
            </Field>
            <Field label={locale === "fa" ? "توضیح کامل FA" : "Long FA"}>
              <textarea
                className="input-base min-h-[80px]"
                value={editing.longDescFa}
                onChange={(e) => setEditing({ ...editing, longDescFa: e.target.value })}
              />
            </Field>
            <Field label={locale === "fa" ? "آدرس تصویر (URL)" : "Image URL"}>
              <input
                className="input-base"
                dir="ltr"
                value={editing.images[0] ?? ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    images: e.target.value ? [e.target.value] : [],
                  })
                }
              />
            </Field>

            <div className="border-t border-brand-gold/15 pt-3 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-brand-green">
                  {locale === "fa" ? "تنوع‌ها (وزن/اندازه)" : "Variants"}
                </h3>
                <button
                  type="button"
                  className="text-xs text-brand-green underline"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      variants: [
                        ...editing.variants,
                        {
                          label: `v${editing.variants.length + 1}`,
                          labelFa: "واحد",
                          labelEn: "unit",
                          priceToman: 100000,
                          stock: "in",
                        },
                      ],
                    })
                  }
                >
                  {locale === "fa" ? "+ افزودن" : "+ Add"}
                </button>
              </div>
              {editing.variants.map((v, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-brand-gold/20 p-3 space-y-2 bg-brand-cream/40"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="input-base text-xs"
                      placeholder={locale === "fa" ? "برچسب FA" : "label FA"}
                      value={v.labelFa}
                      onChange={(e) => {
                        const variants = [...editing.variants];
                        variants[i] = { ...v, labelFa: e.target.value };
                        setEditing({ ...editing, variants });
                      }}
                    />
                    <input
                      className="input-base text-xs"
                      placeholder="key"
                      dir="ltr"
                      value={v.label}
                      onChange={(e) => {
                        const variants = [...editing.variants];
                        variants[i] = { ...v, label: e.target.value };
                        setEditing({ ...editing, variants });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      className="input-base text-xs"
                      value={v.priceToman}
                      onChange={(e) => {
                        const variants = [...editing.variants];
                        variants[i] = { ...v, priceToman: +e.target.value };
                        setEditing({ ...editing, variants });
                      }}
                    />
                    <select
                      className="input-base text-xs"
                      value={v.stock}
                      onChange={(e) => {
                        const variants = [...editing.variants];
                        variants[i] = {
                          ...v,
                          stock: e.target.value as ProductVariant["stock"],
                        };
                        setEditing({ ...editing, variants });
                      }}
                    >
                      <option value="in">{stockLabel("in", locale)}</option>
                      <option value="low">{stockLabel("low", locale)}</option>
                      <option value="out">{stockLabel("out", locale)}</option>
                    </select>
                  </div>
                  {editing.variants.length > 1 && (
                    <button
                      type="button"
                      className="text-xs text-brand-red"
                      onClick={() => {
                        const variants = editing.variants.filter((_, j) => j !== i);
                        setEditing({ ...editing, variants });
                      }}
                    >
                      {locale === "fa" ? "حذف این تنوع" : "Remove variant"}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {saveError && (
              <p className="text-sm text-brand-red bg-brand-red/5 rounded-xl px-3 py-2">{saveError}</p>
            )}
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
