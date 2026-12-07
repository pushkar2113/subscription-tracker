import { useSubscriptions } from './features/subscriptions/hooks/useSubscriptions';

export default function App() {
  const { data, isLoading, error } = useSubscriptions();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (

    <ul className="mx-auto max-w-md space-y-2 p-6">
  {data?.data.map((s) => (
    <li key={s.id} className="flex justify-between rounded-lg border bg-white p-4 shadow-sm">
      <span className="font-medium">{s.name}</span>
      <span>₹{s.amount}</span>
    </li>
  ))}
</ul>
  );
}