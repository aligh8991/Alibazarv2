import type { User } from "./types";

const USERS_KEY = "alibazar.users.v1";
const SESSION_KEY = "alibazar.session.v1";
/** Default admin — change after first login in real deploy */
export const DEFAULT_ADMIN = {
  phone: "09000000000",
  password: "alibazar-admin",
  name: "مدیر علی‌بازار",
};

type StoredUser = User & { password: string };

function loadUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return seedAdmin();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return seedAdmin();
    return parsed;
  } catch {
    return seedAdmin();
  }
}

function seedAdmin(): StoredUser[] {
  const admin: StoredUser = {
    id: "admin-1",
    phone: DEFAULT_ADMIN.phone,
    password: DEFAULT_ADMIN.password,
    name: DEFAULT_ADMIN.name,
    role: "admin",
    createdAt: new Date().toISOString(),
  };
  saveUsers([admin]);
  return [admin];
}

function saveUsers(users: StoredUser[]) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    /* ignore */
  }
}

export function registerUser(data: {
  phone: string;
  password: string;
  name: string;
  email?: string;
}): { ok: true; user: User } | { ok: false; error: string } {
  const users = loadUsers();
  const phone = data.phone.replace(/\D/g, "");
  if (phone.length < 10) return { ok: false, error: "invalid_phone" };
  if (data.password.length < 4) return { ok: false, error: "weak_password" };
  if (users.some((u) => u.phone === phone || u.phone === data.phone)) {
    return { ok: false, error: "exists" };
  }
  const stored: StoredUser = {
    id: crypto.randomUUID(),
    phone: data.phone,
    password: data.password,
    name: data.name.trim() || data.phone,
    email: data.email,
    role: "customer",
    createdAt: new Date().toISOString(),
  };
  users.push(stored);
  saveUsers(users);
  const { password: _, ...user } = stored;
  return { ok: true, user };
}

export function loginUser(
  phone: string,
  password: string
): { ok: true; user: User } | { ok: false; error: string } {
  const users = loadUsers();
  const normalized = phone.replace(/\D/g, "");
  const found = users.find(
    (u) =>
      u.phone === phone ||
      u.phone.replace(/\D/g, "") === normalized
  );
  if (!found || found.password !== password) {
    return { ok: false, error: "invalid" };
  }
  const { password: _, ...user } = found;
  return { ok: true, user };
}

export function saveSession(userId: string) {
  try {
    localStorage.setItem(SESSION_KEY, userId);
  } catch {
    /* ignore */
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

export function getSessionUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    const users = loadUsers();
    const found = users.find((u) => u.id === id);
    if (!found) return null;
    const { password: _, ...user } = found;
    return user;
  } catch {
    return null;
  }
}

export function updateStoredUser(
  id: string,
  patch: Partial<Pick<User, "name" | "email" | "phone">>
): User | null {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx < 0) return null;
  users[idx] = { ...users[idx], ...patch };
  saveUsers(users);
  const { password: _, ...user } = users[idx];
  return user;
}

export function changePassword(userId: string, current: string, next: string): { ok: boolean; error?: string } {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx < 0) return { ok: false, error: "not_found" };
  if (users[idx].password !== current) return { ok: false, error: "wrong" };
  if (next.length < 4) return { ok: false, error: "weak" };
  users[idx].password = next;
  saveUsers(users);
  return { ok: true };
}
