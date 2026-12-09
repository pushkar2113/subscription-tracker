import { useState, type FormEvent } from 'react';
import { Button } from '../../../shared/components/Button';
import { Card } from '../../../shared/components/Card';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';
import { toOptions } from '../utils/format';
import { CATEGORIES, type Subscription } from '../types/subscription';
import { useSaveSubscription } from '../hooks/useSubscriptionMutations';
import { validateSubscription, type FormErrors, type SubscriptionFormValues } from '../utils/validation';

const emptyValues: SubscriptionFormValues = {
  name: '',
  amount: '',
  billingCycle: 'monthly',
  nextBillingDate: '',
  category: 'entertainment',
  status: 'active',
};

interface Props {
  initial?: Subscription; // if given, the form is in "edit" mode
  onDone: () => void;
}

// One form for both Add and Edit.
export function SubscriptionForm({ initial, onDone }: Props) {
  const [values, setValues] = useState<SubscriptionFormValues>(
    initial ? { ...initial, amount: String(initial.amount) } : emptyValues,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const save = useSaveSubscription();

  // One change handler for every field: uses the input's "name" attribute as the key.
  function handleChange(e: { target: { name: string; value: string } }) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // stop the browser from reloading the page
    const found = validateSubscription(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    save.mutate(
      { id: initial?.id, input: { ...values, name: values.name.trim(), amount: Number(values.amount) } },
      { onSuccess: onDone },
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
        <h3 className="text-lg font-semibold sm:col-span-2">
          {initial ? 'Edit subscription' : 'Add subscription'}
        </h3>
        <Input label="Name" name="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Input
          label="Amount"
          name="amount"
          type="number"
          min="0"
          step="0.01"
          value={values.amount}
          onChange={handleChange}
          error={errors.amount}
        />
        <Select
          label="Billing cycle"
          name="billingCycle"
          value={values.billingCycle}
          onChange={handleChange}
          options={toOptions(['monthly', 'yearly'])}
        />
        <Input
          label="Next billing date"
          name="nextBillingDate"
          type="date"
          value={values.nextBillingDate}
          onChange={handleChange}
          error={errors.nextBillingDate}
        />
        <Select
          label="Category"
          name="category"
          value={values.category}
          onChange={handleChange}
          options={toOptions(CATEGORIES)}
        />
        <Select
          label="Status"
          name="status"
          value={values.status}
          onChange={handleChange}
          options={toOptions(['active', 'paused'])}
        />

        {save.isError && (
          <p role="alert" className="text-sm text-red-600 sm:col-span-2">
            {save.error.message}
          </p>
        )}

        <div className="flex gap-2 sm:col-span-2">
          <Button type="submit" disabled={save.isPending}>
            {save.isPending ? 'Saving...' : 'Save'}
          </Button>
          <Button type="button" variant="secondary" onClick={onDone}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
