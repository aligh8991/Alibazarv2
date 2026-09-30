"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart/CartProvider";
import { useT } from "@/components/i18n/LanguageProvider";
import { formatToman } from "@/lib/format";
import { formatVariantLabel } from "@/lib/formatVariant";
import { provinces, shippingMethods } from "@/lib/orders/shipping";
import { generateOrderId, saveOrder } from "@/lib/orders/storage";
import { products } from "@/data/products";
import type { Order } from "@/lib/orders/types";
import type { Locale, Product, ProductVariant } from "@/lib/types";

interface ResolvedItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export function CheckoutForm({ locale }: { locale: Locale }) {
  const t = useT();
  const cart = useCart();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");
  const [shippingMethodId, setShippingMethodId] = useState(shippingMethods[0].id);
  const [submitting, setSubmitting] = useState(false);

  const shipping = shippingMethods.find((m) => m.id === shippingMethodId)!;
  const total = cart.subtotal + shipping.costToman;

  const resolved: ResolvedItem[] = cart.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.label === item.variantLabel);
      if (!variant) return null;
      return { product, variant, quantity: item.quantity };
    })
    .filter((x): x is ResolvedItem => x !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) return;
    setSubmitting(true);

    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      items: resolved.map(({ product, variant, quantity }) => ({
        productId: product.id,
        slug: product.slug,
        variantLabel: variant.label,
        priceToman: variant.priceToman,
        quantity,
        nameFa