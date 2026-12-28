import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";

export interface Reader {
  id: string;
  name: string;
}

interface Room {
  sessions: Map<string, Reader>;
  saved: Record<string, string[]>;
  savedReads: number;
}

const readers: Reader[] = [
  { id: "meera", name: "Meera Joshi" },
  { id: "irfan", name: "Irfan Shaikh" },
  { id: "lata", name: "Lata Pawar" },
];

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurReaders?: Room };
const room = (shared.nadipurReaders ??= {
  sessions: new Map<string, Reader>(),
  saved: { meera: ["Forty lamps for the foot bridge", "A walk along the old canal"], irfan: ["Who built the clock house?"], lata: [] },
  savedReads: 0,
});

/** Opens a session, and gives its id. Null when there is no such reader. */
export function startSession(readerId: string): string | null {
  const reader = readers.find(({ id }) => id === readerId);
  if (!reader) return null;
  const id = randomUUID();
  room.sessions.set(id, reader);
  return id;
}

/** The reader of this request, or null when nobody is signed in. */
export async function currentReader(): Promise<Reader | null> {
  const id = (await cookies()).get("session")?.value;
  await new Promise((done) => setTimeout(done, 10));
  return (id && room.sessions.get(id)) || null;
}

/** The titles that this reader has saved, the newest first. */
export async function readSaved(readerId: string): Promise<string[]> {
  room.savedReads += 1;
  await new Promise((done) => setTimeout(done, 10));
  return [...(room.saved[readerId] ?? [])];
}

export async function addSaved(readerId: string, title: string): Promise<void> {
  room.saved[readerId]?.unshift(title);
}

/** How often readSaved() was called since the server started. */
export const savedReads = () => room.savedReads;
