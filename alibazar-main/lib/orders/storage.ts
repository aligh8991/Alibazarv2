import type { Order } from "./types";

const KEY = "alibazar.orders.v1";

export function getAllOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getOrderById(id: string): Order | undefined {
  return getAllOrders().find((o) => o.id === id);
}

export function saveOrder(order: Order): void {
  if (typeof window === "undefined") return;
  const all = getAllOrders();
  all.unshift(order);
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

/** Generate a short, human-friendly order ID */
export function generateOrderId(): string {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  const time = Date.now().toString(36).slice(-4).toUpperCase();
  return `AB-${time}-${rand}`;
}
export function updateOrderStatus(
  id: string,
  status: string
): boolean {
  if (typeof window === "undefined") return false;
  try {
    const KEY = "alibazar.orders.v1";
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return false;
    const next = list.map((o: { id: string; status?: string }) =>
      o.id === id ? { ...o, status } : o
    );
    localStorage.setItem(KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function deleteOrder(id: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const all = getAllOrders().filter((o) => o.id !== id);
    localStorage.setItem(KEY, JSON.stringify(all));
    return true;
  } catch {
    return false;
  }
}
