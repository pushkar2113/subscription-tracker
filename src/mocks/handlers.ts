import { http, HttpResponse, delay } from 'msw';
import { subscriptions as seed } from './data';
import type { Subscription, CreateSubscriptionInput } from '../features/subscriptions/types/subscription';
import type { Paginated } from '../lib/types';

const BASE = import.meta.env.VITE_API_BASE_URL;
const db: Subscription[] = [...seed];

export const handlers = [
  http.get(`${BASE}/subscriptions`, async ({ request }) => {
    await delay(500); // real network jaisa thoda delay
    const url = new URL(request.url);
    const search = url.searchParams.get('search')?.toLowerCase() ?? '';
    const page = Number(url.searchParams.get('page') ?? 1);
    const pageSize = Number(url.searchParams.get('pageSize') ?? 10);

    const filtered = db.filter((s) => s.name.toLowerCase().includes(search));
    const body: Paginated<Subscription> = {
      data: filtered.slice((page - 1) * pageSize, page * pageSize),
      total: filtered.length,
      page,
      pageSize,
    };
    return HttpResponse.json(body);
  }),

  http.post(`${BASE}/subscriptions`, async ({ request }) => {
    const input = (await request.json()) as CreateSubscriptionInput;
    const created: Subscription = { ...input, id: crypto.randomUUID() };
    db.push(created);
    return HttpResponse.json(created, { status: 201 });
  }),
];