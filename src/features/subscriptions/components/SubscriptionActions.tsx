import { useState } from 'react';
import { Button } from '../../../shared/components/Button';
import type { Subscription } from '../types/subscription';
import { useDeleteSubscription } from '../hooks/useSubscriptionMutations';

interface Props {
  item: Subscription;
  onEdit: (item: Subscription) => void;
}

// Edit + Delete buttons for one row. Delete asks "Are you sure?" first.
export function SubscriptionActions({ item, onEdit }: Props) {
  const [confirming, setConfirming] = useState(false);
  const remove = useDeleteSubscription();

  if (confirming) {
    return (
      <div className="flex items-center justify-end gap-2">
        <span className="text-sm text-gray-700">Delete?</span>
        <Button
          variant="danger"
          disabled={remove.isPending}
          onClick={() => remove.mutate(item.id)}
          aria-label={`Confirm delete ${item.name}`}
        >
          Yes
        </Button>
        <Button variant="secondary" onClick={() => setConfirming(false)}>
          No
        </Button>
      </div>
    );
  }

  return (
    <div className="flex justify-end gap-2">
      <Button variant="secondary" onClick={() => onEdit(item)} aria-label={`Edit ${item.name}`}>
        Edit
      </Button>
      <Button variant="danger" onClick={() => setConfirming(true)} aria-label={`Delete ${item.name}`}>
        Delete
      </Button>
    </div>
  );
}
