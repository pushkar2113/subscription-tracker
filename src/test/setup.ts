import '@testing-library/jest-dom/vitest'; // adds matchers like toBeInTheDocument()
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { resetSubscriptions } from '../features/subscriptions/api/subscriptionApi';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetSubscriptions();
});
