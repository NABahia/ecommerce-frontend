"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getMe } from "@/lib/api";
import type { UserRecord } from "@/lib/types";

const TOKEN_STORAGE_KEY = "ecommerce_auth_token";
const USER_STORAGE_KEY = "ecommerce_auth_user";

interface AuthContextValue {
  token: string | null;
  user: UserRecord | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setSession: (token: string, user: UserRecord) => void;
  updateUser: (user: UserRecord) => void;
  refreshUser: () => Promise<UserRecord | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const clearSession = useCallback(() => {
    setToken(null);
    setUser(null);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, []);

  const setSession = useCallback((nextToken: string, nextUser: UserRecord) => {
    setToken(nextToken);
    setUser(nextUser);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    }
  }, []);

  const updateUser = useCallback((nextUser: UserRecord) => {
    setUser(nextUser);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    }
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) return null;
    try {
      const freshUser = await getMe(token);
      updateUser(freshUser);
      return freshUser;
    } catch {
      clearSession();
      return null;
    }
  }, [token, updateUser, clearSession]);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      if (typeof window === "undefined") {
        setIsLoading(false);
        return;
      }

      const storedToken = window.localStorage.getItem(TOKEN_STORAGE_KEY);
      const storedUserRaw = window.localStorage.getItem(USER_STORAGE_KEY);

      if (!storedToken) {
        if (!cancelled) setIsLoading(false);
        return;
      }

      if (storedUserRaw) {
        try {
          const parsed = JSON.parse(storedUserRaw) as UserRecord;
          if (!cancelled) {
            setToken(storedToken);
            setUser(parsed);
          }
        } catch {
          // ignore malformed localStorage cache
        }
      } else if (!cancelled) {
        setToken(storedToken);
      }

      try {
        const freshUser = await getMe(storedToken);
        if (!cancelled) {
          setToken(storedToken);
          setUser(freshUser);
          window.localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(freshUser)
          );
        }
      } catch {
        if (!cancelled) {
          clearSession();
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    hydrate();

    return () => {
      cancelled = true;
    };
  }, [clearSession]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isLoading,
        isAuthenticated: Boolean(token && user),
        setSession,
        updateUser,
        refreshUser,
        logout: clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
