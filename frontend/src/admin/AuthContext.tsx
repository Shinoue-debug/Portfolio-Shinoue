import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { api } from '@/lib/api';
import type { ApiEnvelope } from '@/lib/types';

export interface AdminUser { id: number; name: string; email: string }
interface Auth {
  user: AdminUser | null | undefined; // undefined = vérification en cours
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
const Ctx = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null | undefined>(undefined);

  const fetchMe = useCallback(async () => {
    try { setUser((await api.get<ApiEnvelope<AdminUser>>('/admin/me')).data); }
    catch { setUser(null); }
  }, []);
  useEffect(() => { void fetchMe(); }, [fetchMe]);

  const login = async (email: string, password: string) => {
    await api.post('/admin/login', { email, password });
    await fetchMe();
  };
  const logout = async () => {
    try { await api.post('/admin/logout'); } finally { setUser(null); }
  };
  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return c;
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const loc = useLocation();
  if (user === undefined) return <div className="grid min-h-screen place-items-center text-muted">Vérification de la session…</div>;
  if (user === null) return <Navigate to="/admin/login" replace state={{ from: loc.pathname }} />;
  return <>{children}</>;
}
