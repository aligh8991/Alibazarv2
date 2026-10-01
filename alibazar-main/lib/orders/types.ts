export interface OrderItem {
  productId: string;
  slug: string;
  variantLabel: string;
  priceToman: number;
  quantity: number;
  nameFa: string;
  nameEn: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  address: ShippingAddress;
  shippingMethod: string;
  shippingCost: number;
  subtotal: number;
  total: number;
  locale: string;
  status: "placed" | "confirmed" | "shipped" | "delivered";
  paymentMethod: "online";
  paidAt?: string;
  trackingCode?: string;
}