import type { CreateSubscriptionInput } from '../types/subscription';

// Form values are kept as strings (that is what <input> gives us).
export interface SubscriptionFormValues {
  name: string;
  amount: string;
  billingCycle: CreateSubscriptionInput['billingCycle'];
  nextBillingDate: string;
  category: CreateSubscriptionInput['category'];
  status: CreateSubscriptionInput['status'];
}

export type FormErrors = Partial<Record<keyof SubscriptionFormValues, string>>;

// Returns an object of error messages. Empty object = form is valid.
export function validateSubscription(values: SubscriptionFormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Name is required';
  if (!(Number(values.amount) > 0)) errors.amount = 'Amount must be greater than 0';
  if (!values.nextBillingDate) errors.nextBillingDate = 'Next billing date is required';
  return errors;
}
