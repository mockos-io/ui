"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { useGetUser } from "@/api/user";
import type { User } from "@/api/model";
import { AUTH_TOKEN_COOKIE_KEY, getCookie } from "@/lib/cookies";

type DashboardContextValue = {
  user: User | null;
  isLoading: boolean;
};

const AuthContext = createContext<DashboardContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(Boolean(getCookie(AUTH_TOKEN_COOKIE_KEY)));
  }, []);

  const { data, isLoading } = useGetUser({
    query: { enabled: hasToken },
  });

  const user = data?.status === 200 ? data.data : null;

  return (
    <AuthContext.Provider value={{ user, isLoading: hasToken && isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
