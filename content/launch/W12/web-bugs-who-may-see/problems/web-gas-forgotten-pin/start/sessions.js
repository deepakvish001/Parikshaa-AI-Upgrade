import { randomBytes } from "node:crypto";

const sessions = new Map();

export function openSession(consumer) {
  const sid = randomBytes(16).toString("hex");
  sessions.set(sid, consumer);
  return sid;
}

export const whoIs = (sid) => sessions.get(sid);

export function closeSession(sid) {
  sessions.delete(sid);
}

export function closeSessionsOf(consumer) {
  for (const [sid, owner] of sessions) if (owner === consumer) sessions.delete(sid);
}
