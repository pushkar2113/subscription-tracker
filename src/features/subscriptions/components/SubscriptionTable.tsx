import { Badge } from '../../../shared/components/Badge';
import { formatCurrency, formatDate } from '../utils/format';
import type { Subscription } from '../types/subscription';
import { SubscriptionActions } from './SubscriptionActions';

interface Props {
  items: Subscription[];
  onEdit: (item: Subscription) => void;
}

// Desktop view (hidden on small screens with "hidden md:table")
export function SubscriptionTable({ items, onEdit }: Props) {
  return (
    <table className="hidden w-full overflow-hidden rounded-lg border border-gray-200 bg-white text-left text-sm md:table">
      <thead className="bg-gray-50 text-gray-600">
        <tr>
          <th className="p-3">Name</th>
          <th className="p-3">Category</th>
          <th className="p-3">Amount</th>
          <th className="p-3">Next billing</th>
          <th className="p-3">Status</th>
          <th className="p-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map((s) => (
          <tr key={s.id} className="border-t border-gray-100">
            <td className="p-3 font-medium">{s.name}</td>
            <td className="p-3">
              <Badge>{s.category}</Badge>
            </td>
            <td className="p-3">
              {formatCurrency(s.amount)} / {s.billingCycle === 'monthly' ? 'mo' : 'yr'}
            </td>
            <td className="p-3">{formatDate(s.nextBillingDate)}</td>
            <td className="p-3">
              <Badge color={s.status === 'active' ? 'green' : 'yellow'}>{s.status}</Badge>
            </td>
            <td className="p-3 text-right">
              <SubscriptionActions item={s} onEdit={onEdit} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
