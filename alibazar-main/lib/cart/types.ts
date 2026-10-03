export interface CartItem {
  productId: string;
  slug: string;
  variantLabel: string;
  priceToman: number;
  quantity: number;
  nameFa: string;
  nameEn: string;
  image?: string;
}

export interface CartState {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (productId: string, variantLabel: string) => void;
  updateQty: (productId: string, variantLabel: string, qty: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}