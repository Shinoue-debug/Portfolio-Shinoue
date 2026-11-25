import { createContext, useContext, type ReactNode } from 'react';
import { useApi, type ApiState } from '@/hooks/useApi';
import type { Profile } from '@/lib/types';

const ProfileCtx = createContext<ApiState<Profile> | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const state = useApi<Profile>('/profile');
  return <ProfileCtx.Provider value={state}>{children}</ProfileCtx.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileCtx);
  if (!ctx) throw new Error('useProfile doit être utilisé dans ProfileProvider');
  return ctx;
}
