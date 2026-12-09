import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { subscriptionApi } from '../api/subscriptionApi';
import type { SubscriptionQuery } from '../types/subscription';

// The query key includes the filters, so each page/search/category is cached separately.
export function useSubscriptions(query: SubscriptionQuery = {}) {
  return useQuery({
    queryKey: ['subscriptions', query],
    queryFn: () => subscriptionApi.getAll(query),
    placeholderData: keepPreviousData, // keep old rows on screen while the next page loads
  });
}
