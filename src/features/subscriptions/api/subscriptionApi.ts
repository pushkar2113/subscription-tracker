import { apiClient } from '../../../lib/apiClient';
import type { Paginated } from '../../../lib/types';
import type { Subscription, CreateSubscriptionInput } from '../types/subscription';

export interface SubscriptionQuery {
  page?: number;
  pageSize?: number;
  search?: string;
}

export const subscriptionApi = {
  getAll: ({ page = 1, pageSize = 10, search = '' }: SubscriptionQuery = {}) => {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize), search });
    return apiClient<Paginated<Subscription>>(`/subscriptions?${params}`);
  },

  create: (input: CreateSubscriptionInput) =>
    apiClient<Subscription>('/subscriptions', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
};