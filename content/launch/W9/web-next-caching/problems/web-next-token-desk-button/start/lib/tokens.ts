const shared = globalThis as typeof globalThis & { tokenBook?: { now: number; waiting: number[] } };
const book = (shared.tokenBook ??= { now: 14, waiting: [15, 16, 17] });
const slowly = () => new Promise((resolve) => setTimeout(resolve, 100));

export async function listTokens(): Promise<{ now: number; waiting: number[] }> {
  return { now: book.now, waiting: [...book.waiting] };
}

/** Calls the next token and gives it, or null when nobody is waiting. */
export async function callNext(): Promise<number | null> {
  await slowly();
  const next = book.waiting.shift();
  if (next === undefined) return null;
  book.now = next;
  return next;
}
