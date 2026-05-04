"use client";

import { useCallback, useEffect, useState } from "react";

export type AuthSessionUser = {
  email: string;
  id: number;
  name: string;
};

export function useAuthSession() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/session", {
        cache: "no-store",
        credentials: "include",
      });
      const payload = (await response.json()) as { user: AuthSessionUser | null };
      setUser(payload.user);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  return {
    user,
    isLoading,
    refreshSession,
  };
}
