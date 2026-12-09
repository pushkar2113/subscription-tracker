import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { SubscriptionForm } from './SubscriptionForm';

describe('SubscriptionForm', () => {
  it('shows validation errors and does not submit when empty', async () => {
    const onDone = vi.fn();
    renderWithProviders(<SubscriptionForm onDone={onDone} />);

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Amount must be greater than 0')).toBeInTheDocument();
    expect(screen.getByText('Next billing date is required')).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();
  });

  it('submits valid data and calls onDone', async () => {
    const onDone = vi.fn();
    renderWithProviders(<SubscriptionForm onDone={onDone} />);

    await userEvent.type(screen.getByLabelText('Name'), 'YouTube Premium');
    await userEvent.type(screen.getByLabelText('Amount'), '129');
    await userEvent.type(screen.getByLabelText('Next billing date'), '2026-12-20');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    // waitFor retries until the async POST has finished
    await vi.waitFor(() => expect(onDone).toHaveBeenCalled());
  });
});
