import type { ReactNode } from 'react';

type Color = 'gray' | 'green' | 'yellow';

const colorClasses: Record<Color, string> = {
  gray: 'bg-gray-100 text-gray-700',
  green: 'bg-emerald-100 text-emerald-800',
  yellow: 'bg-yellow-100 text-yellow-800',
};

export function Badge({ color = 'gray', children }: { color?: Color; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${colorClasses[color]}`}
    >
      {children}
    </span>
  );
}
