import type { Subscription } from '../types/subscription';

// Yearly plans are spread across 12 months so everything is "per month".
export function monthlyCost(sub: Subscription): number {
  return sub.billingCycle === 'yearly' ? sub.amount / 12 : sub.amount;
}

// Total monthly spend of active subscriptions only.
export function totalMonthlySpend(subs: Subscription[]): number {
  return subs.filter((s) => s.status === 'active').reduce((sum, s) => sum + monthlyCost(s), 0);
}

// Active subscriptions renewing between today and `days` days from today, soonest first.
// `today` is a parameter so tests can pass a fixed date.
export function upcomingRenewals(subs: Subscription[], today: Date, days = 7): Subscription[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()); // midnight today
  const end = new Date(start);
  end.setDate(end.getDate() + days);

  return subs
    .filter((s) => {
      // "2026-12-15" + "T00:00" makes JS read it as a local date (not UTC)
      const date = new Date(`${s.nextBillingDate}T00:00`);
      return s.status === 'active' && date >= start && date <= end;
    })
    .sort((a, b) => a.nextBillingDate.localeCompare(b.nextBillingDate));
}
