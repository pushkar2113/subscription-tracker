import { createContext, useContext } from 'react';
import type { LoginInput } from '../types/auth';

export interface AuthContextValue {
  isLoggedIn: boolean;
  login: (input: LoginInput) => Promise<void>;
  logout: () => void;
}

// Kept in its own file (not with the Provider component) so Vite fast-refresh works.
export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>');
  return value;
}
