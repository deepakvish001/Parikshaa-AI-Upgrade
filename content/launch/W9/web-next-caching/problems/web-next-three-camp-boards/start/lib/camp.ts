// The camp's register. It counts how often each of its three books is read.
const shared = globalThis as typeof globalThis & { campBooks?: { waiting: number; reads: { rules: number; camps: number; queue: number } } };
const books = (shared.campBooks ??= { waiting: 3, reads: { rules: 0, camps: 0, queue: 0 } });
const slowly = () => new Promise((resolve) => setTimeout(resolve, 20));

export async function readRules(): Promise<string[]> {
  books.reads.rules += 1;
  await slowly();
  return ["Sleep well the night before.", "Eat something two hours earlier.", "Bring a photo card."];
}

export async function readCamps(): Promise<string[]> {
  books.reads.camps += 1;
  await slowly();
  return ["Nashik, 10 January", "Alibag, 17 January", "Satara, 24 January"];
}

export async function readWaiting(): Promise<number> {
  books.reads.queue += 1;
  await slowly();
  return books.waiting;
}

export function oneMoreWaits(): number {
  books.waiting += 1;
  return books.waiting;
}

export function countReads() {
  return books.reads;
}
