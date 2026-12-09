import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { formatCurrency, formatDate } from '../utils/format';
import type { Subscription } from '../types/subscription';
import { SubscriptionActions } from './SubscriptionActions';

interface Props {
  items: Subscription[];
  onEdit: (item: Subscription) => void;
}

// Mobile view (hidden on medium+ screens with "md:hidden")
export function SubscriptionCardList({ items, onEdit }: Props) {
  return (
    <ul className="space-y-3 md:hidden">
      {items.map((s) => (
        <li key={s.id}>
          <Card className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">{s.name}</span>
              <span className="font-semibold">{formatCurrency(s.amount)}</span>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
              <Badge>{s.category}</Badge>
              <Badge color={s.status === 'active' ? 'green' : 'yellow'}>{s.status}</Badge>
              <span>
                {s.billingCycle} · next {formatDate(s.nextBillingDate)}
              </span>
            </div>
            <SubscriptionActions item={s} onEdit={onEdit} />
          </Card>
        </li>
      ))}
    </ul>
  );
}
