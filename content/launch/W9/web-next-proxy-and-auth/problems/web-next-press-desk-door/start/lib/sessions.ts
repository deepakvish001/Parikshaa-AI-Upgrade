import { randomUUID } from "node:crypto";

export interface Session {
  id: string;
  userId: string;
}

// Kept on globalThis: Next builds pages and actions apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurSessions?: Map<string, Session> };
const sessions = (shared.nadipurSessions ??= new Map<string, Session>());

/** Opens a session for a person and gives its id, which nobody can guess. */
export async function createSession(userId: string): Promise<string> {
  const id = randomUUID();
  sessions.set(id, { id, userId });
  return id;
}

/** The session, or null when there is none with this id or it has ended. */
export async function readSession(id: string): Promise<Session | null> {
  return sessions.get(id) ?? null;
}

export async function endSession(id: string): Promise<void> {
  sessions.delete(id);
}

export async function countSessions(): Promise<number> {
  return sessions.size;
}
