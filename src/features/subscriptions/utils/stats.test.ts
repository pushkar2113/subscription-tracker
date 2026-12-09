import { describe, expect, it } from 'vitest';
import { monthlyCost, totalMonthlySpend, upcomingRenewals } from './stats';
import type { Subscription } from '../types/subscription';

const make = (over: Partial<Subscription>): Subscription => ({
  id: '1',
  name: 'Test',
  amount: 100,
  billingCycle: 'monthly',
  nextBillingDate: '2026-12-10',
  category: 'other',
  status: 'active',
  ...over,
});

describe('stats utils', () => {
  it('divides yearly amount by 12', () => {
    expect(monthlyCost(make({ amount: 1200, billingCycle: 'yearly' }))).toBe(100);
    expect(monthlyCost(make({ amount: 50 }))).toBe(50);
  });

  it('ignores paused subscriptions in total spend', () => {
    const subs = [
      make({ amount: 100 }),
      make({ amount: 1200, billingCycle: 'yearly' }),
      make({ amount: 999, status: 'paused' }),
    ];
    expect(totalMonthlySpend(subs)).toBe(200);
  });

  it('returns only renewals within the next 7 days, soonest first', () => {
    const subs = [
      make({ id: 'a', nextBillingDate: '2026-12-14' }),
      make({ id: 'b', nextBillingDate: '2026-12-09' }),
      make({ id: 'c', nextBillingDate: '2026-12-20' }), // too far
      make({ id: 'd', nextBillingDate: '2026-12-01' }), // in the past
    ];
    const result = upcomingRenewals(subs, new Date(2026, 11, 8));
    expect(result.map((s) => s.id)).toEqual(['b', 'a']);
  });
});
