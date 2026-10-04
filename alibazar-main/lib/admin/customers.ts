/** List registered customers from auth storage */
export function getCustomerUsers(): Array<{
  id: string;
  phone: string;
  name: string;
  email?: string;
  role: string;
  createdAt: string;
}> {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("alibazar.users.v1");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((u: { role?: string }) => u.role !== "admin")
      .map((u: { id: string; phone: string; name: string; email?: string; role: string; createdAt: string; password?: string }) => ({
        id: u.id,
        phone: u.phone,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      }));
  } catch {
    return [];
  }
}
