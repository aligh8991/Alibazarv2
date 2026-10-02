const KEY = "alibazar.admin.reviews.v1";

export type Review = {
  id: string;
  productId: string;
  productName: string;
  author: string;
  rating: number;
  body: string;
  status: "pending" | "approved" | "hidden";
  createdAt: string;
};

export function getReviews(): Review[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReviews(list: Review[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export function addReview(r: Omit<Review, "id" | "createdAt" | "status">) {
  const list = getReviews();
  list.unshift({
    ...r,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  });
  saveReviews(list);
}

export function setReviewStatus(id: string, status: Review["status"]) {
  const list = getReviews().map((r) => (r.id === id ? { ...r, status } : r));
  saveReviews(list);
}

export function deleteReview(id: string) {
  saveReviews(getReviews().filter((r) => r.id !== id));
}
