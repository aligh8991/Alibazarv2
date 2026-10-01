import { articles as staticPosts, type Article } from "@/data/journal";

const KEY = "alibazar.admin.journal.v1";
const DELETED_KEY = "alibazar.admin.journal.deleted.v1";

export type JournalPost = Article;

function loadOverlay(): Record<string, JournalPost> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveOverlay(o: Record<string, JournalPost>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch {
    /* ignore */
  }
}

function loadDeleted(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getJournalPosts(): JournalPost[] {
  const overlay = loadOverlay();
  const deleted = new Set(loadDeleted());
  const byId = new Map<string, JournalPost>();
  staticPosts.forEach((p) => {
    if (!deleted.has(p.slug)) byId.set(p.slug, p);
  });
  Object.values(overlay).forEach((p) => {
    if (!deleted.has(p.slug)) byId.set(p.slug, p);
  });
  return Array.from(byId.values());
}

export function saveJournalPost(p: JournalPost) {
  const o = loadOverlay();
  o[p.slug] = p;
  saveOverlay(o);
}

export function deleteJournalPost(slug: string) {
  const o = loadOverlay();
  delete o[slug];
  saveOverlay(o);
  try {
    const d = loadDeleted();
    if (!d.includes(slug)) {
      d.push(slug);
      localStorage.setItem(DELETED_KEY, JSON.stringify(d));
    }
  } catch {
    /* ignore */
  }
}
