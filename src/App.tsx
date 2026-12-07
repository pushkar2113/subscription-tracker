import { useSubscriptions } from './features/subscriptions/hooks/useSubscriptions';

export default function App() {
  const { data, isLoading, error } = useSubscriptions();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data?.data.map((s) => (
        <li key={s.id}>{s.name} – ₹{s.amount}</li>
      ))}
    </ul>
  );
}