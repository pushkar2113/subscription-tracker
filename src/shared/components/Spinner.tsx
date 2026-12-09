// role="status" lets screen readers announce that something is loading.
export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" className="flex justify-center p-6">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-emerald-700" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

// Grey animated boxes shown while a list is loading.
export function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-14 animate-pulse rounded-lg bg-gray-200" />
      ))}
      <span className="sr-only">Loading</span>
    </div>
  );
}
