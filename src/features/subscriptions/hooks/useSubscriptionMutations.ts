import { useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionApi } from '../api/subscriptionApi';
import type { CreateSubscriptionInput } from '../types/subscription';

// After any change, mark all 'subscriptions' queries as stale so lists refetch.
function useInvalidateSubscriptions() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
}

// Create when there is no id, otherwise update (PATCH).
export function useSaveSubscription() {
  const invalidate = useInvalidateSubscriptions();
  return useMutation({
    mutationFn: ({ id, input }: { id?: string; input: CreateSubscriptionInput }) =>
      id ? subscriptionApi.update(id, input) : subscriptionApi.create(input),
    onSuccess: invalidate,
  });
}

export function useDeleteSubscription() {
  const invalidate = useInvalidateSubscriptions();
  return useMutation({
    mutationFn: (id: string) => subscriptionApi.remove(id),
    onSuccess: invalidate,
  });
}
