"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { AuthState, User } from "./types";
import {
  clearSession,
  getSessionUser,
  loginUser,
  registerUser,
  saveSession,
  updateStoredUser,
} from "./storage";

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(getSessionUser());
    setReady(true);
  }, []);

  const signIn: AuthState["signIn"] = useCallback((phone, password) => {
    const res = loginUser(phone, password);
    if (!res.ok) return { ok: false, error: res.error };
    saveSession(res.user.id);
    setUser(res.user);
    return { ok: true };
  }, []);

  const signUp: AuthState["signUp"] = useCallback((data) => {
    const res = registerUser(data);
    if (!res.ok) return { ok: false, error: res.error };
    saveSession(res.user.id);
    setUser(res.user);
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const updateProfile: AuthState["updateProfile"] = useCallback((patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = updateStoredUser(prev.id, patch);
      return next ?? prev;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, ready, signIn, signUp, signOut, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      ready: true,
      signIn: () => ({ ok: false, error: "no_provider" }),
      signUp: () => ({ ok: false, error: "no_provider" }),
      signOut: () => {},
      updateProfile: () => {},
    } satisfies AuthState;
  }
  return ctx;
}
