import { randomUUID } from "node:crypto";

export interface Session {
  id: string;
  userId: string;
}

// Kept on globalThis: Next builds pages and actions apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurSessions?: Map<string, Session> };
const sessions = (shared.nadipurSessions ??= new Map<string, Session>());

/** Opens a session on one device and gives its id, which nobody can guess. */
export async function createSession(userId: string): Promise<string> {
  const id = randomUUID();
  sessions.set(id, { id, userId });
  return id;
}

/** The session, or null when there is none with this id or it has ended. */
export async function readSession(id: string): Promise<Session | null> {
  console.log("session store: read");
  return sessions.get(id) ?? null;
}

/** On how many devices a person is signed in. */
export async function countSessionsOf(userId: string): Promise<number> {
  return [...sessions.values()].filter((session) => session.userId === userId).length;
}

export async function endSession(id: string): Promise<void> {
  sessions.delete(id);
}

export async function endSessionsOf(userId: string): Promise<void> {
  for (const session of sessions.values()) if (session.userId === userId) sessions.delete(session.id);
}
