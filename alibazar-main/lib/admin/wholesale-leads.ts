const KEY = "alibazar.admin.wholesale.v1";

export type WholesaleLead = {
  id: string;
  name: string;
  phone: string;
  company?: string;
  message?: string;
  createdAt: string;
  status: "new" | "contacted" | "closed";
};

export function getLeads(): WholesaleLead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLeads(list: WholesaleLead[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export function addLead(partial: Omit<WholesaleLead, "id" | "createdAt" | "status">) {
  const list = getLeads();
  list.unshift({
    ...partial,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  });
  saveLeads(list);
}

export function setLeadStatus(id: string, status: WholesaleLead["status"]) {
  saveLeads(getLeads().map((l) => (l.id === id ? { ...l, status } : l)));
}

export function deleteLead(id: string) {
  saveLeads(getLeads().filter((l) => l.id !== id));
}
