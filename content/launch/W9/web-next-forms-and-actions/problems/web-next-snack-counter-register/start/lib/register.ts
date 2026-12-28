export interface Entry {
  id: number;
  item: string;
  packets: number;
}

// Kept on globalThis, so that every part of the site has the same register.
const shared = globalThis as typeof globalThis & { snackRegister?: Entry[] };
const entries: Entry[] = (shared.snackRegister ??= [
  { id: 1, item: "Glucose biscuits", packets: 24 },
  { id: 2, item: "Mango juice", packets: 12 },
]);

export async function listEntries(): Promise<Entry[]> {
  return [...entries];
}

export async function addEntry(item: string, packets: number): Promise<void> {
  entries.push({ id: entries.length + 1, item, packets });
}
