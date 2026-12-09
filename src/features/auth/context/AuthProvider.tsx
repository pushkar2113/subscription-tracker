import { useState, type ReactNode } from 'react';
import { authApi } from '../api/authApi';
import { tokenStorage } from '../../../lib/tokenStorage';
import { AuthContext } from './authContext';
import type { LoginInput } from '../types/auth';

// Makes login state available to every component (like an InheritedWidget/Provider in Flutter).
export function AuthProvider({ children }: { children: ReactNode }) {
  // Start from localStorage so the user stays logged in after a refresh
  const [token, setToken] = useState(tokenStorage.get());

  async function login(input: LoginInput) {
    const { token } = await authApi.login(input); // throws on wrong credentials
    tokenStorage.set(token);
    setToken(token);
  }

  function logout() {
    tokenStorage.clear();
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!token, login, logout }}>{children}</AuthContext.Provider>
  );
}
