import { randomUUID } from "node:crypto";
import type { Role, User } from "@/lib/users";

export interface Session {
  id: string;
  userId: string;
  name: string;
  role: Role;
  startedAt: string;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a store of its own.
const shared = globalThis as typeof globalThis & { nadipurSessions?: Map<string, Session> };
const sessions = (shared.nadipurSessions ??= new Map<string, Session>());

/** Opens a session when a person signs in, and gives its id. */
export async function createSession(user: User): Promise<string> {
  const id = randomUUID();
  sessions.set(id, { id, userId: user.id, name: user.name, role: user.role, startedAt: new Date().toISOString() });
  return id;
}

/** The session, or null when there is none with this id. */
export async function readSession(id: string): Promise<Session | null> {
  return sessions.get(id) ?? null;
}
