import { useSubscriptions } from '../features/subscriptions/hooks/useSubscriptions';
import { totalMonthlySpend, upcomingRenewals } from '../features/subscriptions/utils/stats';
import { formatCurrency, formatDate } from '../features/subscriptions/utils/format';
import { Card } from '../shared/components/Card';
import { Skeleton } from '../shared/components/Spinner';
import { ErrorState } from '../shared/components/ErrorState';
import { EmptyState } from '../shared/components/EmptyState';

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </Card>
  );
}

export default function DashboardPage() {
  // Assumption: a user has < 100 subscriptions, so one big page is enough for the totals.
  const { data, isPending, isError, error, refetch } = useSubscriptions({ pageSize: 100 });

  if (isPending) return <Skeleton rows={3} />;
  if (isError) return <ErrorState message={error.message} onRetry={() => refetch()} />;

  const subs = data.data;
  const activeCount = subs.filter((s) => s.status === 'active').length;
  const renewals = upcomingRenewals(subs, new Date());

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Monthly spend" value={formatCurrency(totalMonthlySpend(subs))} />
        <StatCard label="Active subscriptions" value={String(activeCount)} />
      </div>

      <section>
        <h3 className="mb-3 text-lg font-semibold">Renewals in the next 7 days</h3>
        {renewals.length === 0 ? (
          <EmptyState title="No renewals in the next 7 days." />
        ) : (
          <ul className="space-y-2">
            {renewals.map((s) => (
              <li key={s.id}>
                <Card className="flex justify-between">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-gray-600">
                    {formatCurrency(s.amount)} on {formatDate(s.nextBillingDate)}
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
