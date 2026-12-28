export interface Item {
  id: number;
  name: string;
  place: string;
}

// Kept on globalThis: Next builds pages and route handlers apart, and each would have a list of its own.
const shared = globalThis as typeof globalThis & { shelfItems?: Item[] };
const items: Item[] = (shared.shelfItems ??= [
  { id: 1, name: "Blue umbrella", place: "Canteen" },
  { id: 2, name: "Steel bottle", place: "Library" },
]);

export async function listItems(): Promise<Item[]> {
  return [...items];
}

export async function addItem(name: string, place: string): Promise<Item> {
  const item = { id: items.length + 1, name, place };
  items.push(item);
  return item;
}
