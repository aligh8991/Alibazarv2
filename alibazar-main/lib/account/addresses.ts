import type { ShippingAddress } from "@/lib/orders/types";

const KEY = "alibazar.addresses.v1";

export interface SavedAddress extends ShippingAddress {
  id: string;
  label: string; // e.g. "Home", "Office"
}

export function getSavedAddresses(): SavedAddress[] {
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

export function saveAddress(addr: Omit<SavedAddress, "id">): SavedAddress {
  const all = getSavedAddresses();
  const newAddr: SavedAddress = { ...addr, id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) };
  all.push(newAddr);
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* ignore */ }
  return newAddr;
}

export function removeAddress(id: string): void {
  const all = getSavedAddresses().filter((a) => a.id !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}