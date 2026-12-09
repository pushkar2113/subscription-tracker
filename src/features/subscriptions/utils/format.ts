// Small helpers to show money and dates nicely.

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}

// "2026-12-15" -> "15 Dec 2026"
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ['monthly', 'yearly'] -> [{ value: 'monthly', label: 'Monthly' }, ...] for <Select>
export function toOptions(values: string[]) {
  return values.map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }));
}
