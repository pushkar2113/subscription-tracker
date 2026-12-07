import { useQuery } from '@tanstack/react-query';
import { subscriptionApi, type SubscriptionQuery } from '../api/subscriptionApi';

export function useSubscriptions(query: SubscriptionQuery = {}) {
  return useQuery({
    queryKey: ['subscriptions', query],
    queryFn: () => subscriptionApi.getAll(query),
  });
}