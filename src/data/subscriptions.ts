import type { Subscription } from '../features/subscriptions/types/subscription';

export const subscriptions: Subscription[] = [
  { id: '1', name: 'Netflix', amount: 649, billingCycle: 'monthly', nextBillingDate: '2026-12-10', category: 'entertainment', status: 'active' },
  { id: '2', name: 'Spotify', amount: 119, billingCycle: 'monthly', nextBillingDate: '2026-12-15', category: 'entertainment', status: 'active' },
  { id: '3', name: 'Cult.fit', amount: 9999, billingCycle: 'yearly', nextBillingDate: '2027-03-01', category: 'fitness', status: 'active' },
  { id: '4', name: 'Adobe Creative Cloud', amount: 599, billingCycle: 'monthly', nextBillingDate: '2026-12-20', category: 'utilities', status: 'active' },
  { id: '5', name: 'Amazon Prime', amount: 1299, billingCycle: 'yearly', nextBillingDate: '2027-01-01', category: 'entertainment', status: 'active' },
  { id: '6', name: 'Disney+', amount: 799, billingCycle: 'monthly', nextBillingDate: '2026-12-25', category: 'entertainment', status: 'active' },
  { id: '7', name: 'Fitbit', amount: 9999, billingCycle: 'yearly', nextBillingDate: '2027-03-01', category: 'fitness', status: 'active' },
  { id: '8', name: 'Apple Music', amount: 999, billingCycle: 'monthly', nextBillingDate: '2026-12-30', category: 'entertainment', status: 'active' },
];