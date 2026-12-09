import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { AppLayout } from '../shared/components/AppLayout';
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute';
import LoginPage from '../pages/LoginPage';

// lazy() loads the page code only when the user opens that page
const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const SubscriptionsPage = lazy(() => import('../pages/SubscriptionsPage'));

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'subscriptions', element: <SubscriptionsPage /> },
    ],
  },
]);
