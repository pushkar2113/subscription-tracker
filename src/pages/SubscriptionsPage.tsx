import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useSubscriptions } from '../features/subscriptions/hooks/useSubscriptions';
import { SubscriptionFilters } from '../features/subscriptions/components/SubscriptionFilters';
import { SubscriptionTable } from '../features/subscriptions/components/SubscriptionTable';
import { SubscriptionForm } from '../features/subscriptions/components/SubscriptionForm';
import { SubscriptionCardList } from '../features/subscriptions/components/SubscriptionCardList';
import type { Category, Subscription } from '../features/subscriptions/types/subscription';
import { Pagination } from '../shared/components/Pagination';
import { Skeleton } from '../shared/components/Spinner';
import { ErrorState } from '../shared/components/ErrorState';
import { EmptyState } from '../shared/components/EmptyState';
import { Button } from '../shared/components/Button';

const PAGE_SIZE = 5;

export default function SubscriptionsPage() {
  // Filters live in the URL (?page=2&search=net&category=fitness)
  // so a refresh or shared link shows the same list.
  const [searchParams, setSearchParams] = useSearchParams();
  // null = form closed, 'new' = adding, a Subscription = editing that one
  const [editing, setEditing] = useState<Subscription | 'new' | null>(null);
  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';
  const category = (searchParams.get('category') ?? '') as Category | '';

  const { data, isPending, isError, error, refetch } = useSubscriptions({
    page,
    pageSize: PAGE_SIZE,
    search,
    category,
  });

  // Update one URL param. Changing a filter resets to page 1.
  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  }

  function renderList() {
    if (isPending) return <Skeleton rows={PAGE_SIZE} />;
    if (isError) return <ErrorState message={error.message} onRetry={() => refetch()} />;
    if (data.data.length === 0) return <EmptyState title="No subscriptions found." />;
    return (
      <>
        <SubscriptionTable items={data.data} onEdit={setEditing} />
        <SubscriptionCardList items={data.data} onEdit={setEditing} />
        <Pagination
          page={page}
          totalPages={Math.ceil(data.total / PAGE_SIZE)}
          onPageChange={(p) => updateParam('page', String(p))}
        />
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Subscriptions</h2>
        <Button onClick={() => setEditing('new')}>Add subscription</Button>
      </div>
      {editing && (
        <SubscriptionForm
          // key makes React create a fresh form when switching between items
          key={editing === 'new' ? 'new' : editing.id}
          initial={editing === 'new' ? undefined : editing}
          onDone={() => setEditing(null)}
        />
      )}
      <SubscriptionFilters
        search={search}
        category={category}
        onSearchChange={(v) => updateParam('search', v)}
        onCategoryChange={(v) => updateParam('category', v)}
      />
      {renderList()}
    </div>
  );
}
