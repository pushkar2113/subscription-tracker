import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../test/renderWithProviders';
import { subscriptionApi } from '../features/subscriptions/api/subscriptionApi';
import SubscriptionsPage from './SubscriptionsPage';

describe('SubscriptionsPage', () => {
  it('renders subscriptions from the local data', async () => {
    renderWithProviders(<SubscriptionsPage />);

    // Table (desktop) and cards (mobile) are both in the DOM, so there are 2 matches
    expect(await screen.findAllByText('Netflix')).toHaveLength(2);
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
  });

  it('uses the search query param from the URL', async () => {
    renderWithProviders(<SubscriptionsPage />, { route: '/?search=spot' });

    expect(await screen.findAllByText('Spotify')).toHaveLength(2);
    expect(screen.queryByText('Netflix')).not.toBeInTheDocument();
  });

  it('shows an error with a retry button', async () => {
    vi.spyOn(subscriptionApi, 'getAll').mockRejectedValue(new Error('Server down'));
    renderWithProviders(<SubscriptionsPage />);

    expect(await screen.findByText('Server down')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});
