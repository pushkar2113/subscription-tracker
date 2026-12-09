import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '../context/authContext';

// Shows the page only when logged in; otherwise sends the user to /login.
export function ProtectedRoute({ children }: Readonly<{ children: ReactNode }>) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}
