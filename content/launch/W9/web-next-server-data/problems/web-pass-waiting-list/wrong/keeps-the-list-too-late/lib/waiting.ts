import { readPaper } from "./paper";

const shared = globalThis as typeof globalThis & { waiting?: string[] };

export async function waitingList(): Promise<string[]> {
  if (shared.waiting === undefined) shared.waiting = await readPaper();
  return shared.waiting;
}

export async function join(name: string): Promise<number> {
  const list = await waitingList();
  if (!list.includes(name)) list.push(name);
  return list.indexOf(name) + 1;
}
