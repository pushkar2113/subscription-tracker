export type BillingCycle = 'monthly' | 'yearly';
export type Category = 'entertainment' | 'utilities' | 'fitness' | 'other';
export type SubscriptionStatus = 'active' | 'paused';

export const CATEGORIES: Category[] = ['entertainment', 'utilities', 'fitness', 'other'];

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingCycle: BillingCycle;
  nextBillingDate: string; // ISO date "2026-12-15"
  category: Category;
  status: SubscriptionStatus;
}

// POST body: everything except the id (the server creates the id)
export type CreateSubscriptionInput = Omit<Subscription, 'id'>;

// PATCH body: any subset of fields can be sent
export type UpdateSubscriptionInput = Partial<CreateSubscriptionInput>;

// Query params for GET /subscriptions
export interface SubscriptionQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: Category | '';
}
