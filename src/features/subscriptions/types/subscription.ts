export type BillingCycle = 'monthly' | 'yearly';
export type Category = 'entertainment' | 'utilities' | 'fitness' | 'other';

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingCycle: BillingCycle;
  nextBillingDate: string; // ISO date "2026-12-15"
  category: Category;
  status: 'active' | 'paused';
}

export type CreateSubscriptionInput = Omit<Subscription, 'id'>;