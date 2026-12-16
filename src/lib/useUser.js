"use client";
import { useCallback, useEffect, useState } from "react";
import { useSession } from "./auth-client";
import { apiGet } from "./api";
export function useCurrentUser() {
  const { data: session, isPending, refetch } = useSession();
  const [user, setUser] = useState(null);
  const load = useCallback(async () => {
    try { const d = await apiGet("/api/me"); setUser(d.user); return d.user; } catch { setUser(null); }
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (session?.user) load(); else if (!isPending) setUser(null); }, [session, isPending, load]);
  const refresh = useCallback(async () => { await refetch?.(); return load(); }, [refetch, load]);
  return { user: session?.user ? (user || session.user) : null, sessionUser: session?.user || null, loading: isPending || (!!session?.user && !user), refresh };
}
