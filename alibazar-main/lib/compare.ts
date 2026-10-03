/** Compare up to 3 products — localStorage */

const KEY = "alibazar.compare.v1";
const MAX = 3;

export function loadCompare(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function saveCompare(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids.slice(0, MAX)));
  } catch {
    /* ignore */
  }
}

export function toggleCompare(id: string): string[] {
  let list = loadCompare();
  if (list.includes(id)) list = list.filter((x) => x !== id);
  else if (list.length < MAX) list = [...list, id];
  saveCompare(list);
  return list;
}

export function clearCompare() {
  saveCompare([]);
}
