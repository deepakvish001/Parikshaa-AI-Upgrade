import { randomUUID } from "node:crypto";

export interface Session {
  id: string;
  userId: string;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurSessions?: Map<string, Session> };
const sessions = (shared.nadipurSessions ??= new Map<string, Session>());

export async function createSession(userId: string): Promise<string> {
  const id = randomUUID();
  sessions.set(id, { id, userId });
  return id;
}

/** The session, or null when there is none with this id or it has ended. A slow way over the network: 80 ms. */
export async function readSession(id: string): Promise<Session | null> {
  console.log("session store: read");
  await new Promise((done) => setTimeout(done, 80));
  return sessions.get(id) ?? null;
}

export async function endAllSessions(): Promise<void> {
  sessions.clear();
}
