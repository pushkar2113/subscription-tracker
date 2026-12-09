import { subscriptions } from '../../../data/subscriptions';
import type { Subscription, SubscriptionQuery } from '../types/subscription';

// Copy of the list from the data file. We change this copy when adding, editing or deleting.
let list: Subscription[] = subscriptions.slice();

// Tests call this so every test starts with the original list
export function resetSubscriptions() {
  list = subscriptions.slice();
}

// Wait a little so the loading text shows, like a real server
function wait() {
  return new Promise((resolve) => setTimeout(resolve, 300));
}

async function getAll(query: SubscriptionQuery = {}) {
  await wait();

  const page = query.page || 1;
  const pageSize = query.pageSize || 10;
  const search = (query.search || '').toLowerCase();
  const category = query.category || '';

  // Keep only the items that match the search and category
  const filtered: Subscription[] = [];
  for (const item of list) {
    const nameMatches = item.name.toLowerCase().includes(search);
    const categoryMatches = category === '' || item.category === category;
    if (nameMatches && categoryMatches) {
      filtered.push(item);
    }
  }

  // Take only the items for the current page
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    data: filtered.slice(start, end),
    total: filtered.length,
    page: page,
    pageSize: pageSize,
  };
}

async function getById(id: string) {
  await wait();
  const item = list.find((s) => s.id === id);
  if (!item) {
    throw new Error('Subscription not found');
  }
  return item;
}

async function create(input: Omit<Subscription, 'id'>) {
  await wait();
  const newItem: Subscription = { ...input, id: String(Date.now()) };
  list.push(newItem);
  return newItem;
}

async function update(id: string, input: Partial<Subscription>) {
  await wait();
  const index = list.findIndex((s) => s.id === id);
  if (index === -1) {
    throw new Error('Subscription not found');
  }
  list[index] = { ...list[index], ...input };
  return list[index];
}

async function remove(id: string) {
  await wait();
  list = list.filter((s) => s.id !== id);
}

export const subscriptionApi = { getAll, getById, create, update, remove };
