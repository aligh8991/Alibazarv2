export type UserRole = "customer" | "admin";

export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  ready: boolean;
  signIn: (phone: string, password: string) => { ok: boolean; error?: string };
  signUp: (data: { phone: string; password: string; name: string; email?: string }) => { ok: boolean; error?: string };
  signOut: () => void;
  updateProfile: (patch: Partial<Pick<User, "name" | "email" | "phone">>) => void;
}
