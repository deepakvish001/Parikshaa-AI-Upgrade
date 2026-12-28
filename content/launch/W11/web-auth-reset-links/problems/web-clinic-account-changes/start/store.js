import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import { promisify } from "node:util";

// The clinic's data. Every function answers with a promise, after a short wait, as a database does.
const scryptAsync = promisify(scrypt);
// N is lighter than at work, so that the exercise is quick.
const hash = (password, salt) => scryptAsync(password, salt, 32, { N: 4096 });

async function hashed(password) {
  const salt = randomBytes(16);
  return { salt, key: await hash(password, salt) };
}

// ---- People: { id, name, email }
const people = [
  { id: 1, name: "Farida Shaikh", email: "farida@post.example", password: await hashed("tulsi-and-ginger") },
  { id: 2, name: "Joseph D'Souza", email: "joseph@post.example", password: await hashed("monsoon-cricket") },
  { id: 3, name: "Lata Pawar", email: "lata@post.example", password: await hashed("mango-in-may") },
];
const open = ({ id, name, email }) => ({ id, name, email });

/** The person with this email, or null. */
export async function personByEmail(email) {
  await wait(5);
  const found = people.find((p) => p.email === email.trim().toLowerCase());
  return found ? open(found) : null;
}

/** The person, if email and password belong together, or null. */
export async function checkPassword(email, password) {
  const found = people.find((p) => p.email === email.trim().toLowerCase());
  const kept = found?.password ?? (await hashed("nobody"));
  const same = timingSafeEqual(kept.key, await hash(password, kept.salt));
  return found && same ? open(found) : null;
}

/** Whether this is the password of the person with this number. */
export async function isPasswordOf(personId, password) {
  const { password: kept } = people.find((p) => p.id === personId);
  return timingSafeEqual(kept.key, await hash(password, kept.salt));
}

/** Gives a person a new password. Only its hash is kept. */
export async function setPassword(personId, password) {
  people.find((p) => p.id === personId).password = await hashed(password);
}

/**
 * Gives a person a new email, if nobody else has it. True if it is theirs now;
 * false, and nothing has changed, if it belongs to another person.
 */
export async function changeEmail(personId, email) {
  await wait(20);
  const wanted = email.trim().toLowerCase();
  if (people.some((p) => p.email === wanted && p.id !== personId)) return false;
  people.find((p) => p.id === personId).email = wanted;
  return true;
}

// ---- Sessions, one for each browser that has logged in: { id, personId }
const sessions = new Map();

/** Logs a person in: a new session, and its cookie on the answer. */
export async function startSession(res, personId) {
  const id = randomBytes(32).toString("hex");
  sessions.set(id, personId);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax" });
}

/** The person logged in with this session, or null. */
export async function personOfSession(id) {
  const found = people.find((p) => p.id === sessions.get(id));
  await wait(5);
  return found ? open(found) : null;
}

/** The sessions of everybody: [{ id, personId }, …]. */
export async function allSessions() {
  await wait(20);
  return [...sessions].map(([id, personId]) => ({ id, personId }));
}

/** Ends one session: its cookie is worth nothing from now on. */
export async function endSession(id) {
  await wait(20);
  sessions.delete(id);
}

// ---- Links in letters: { key, kind, personId, endsAt, email }. `kind` is "reset" or "email".
const links = new Map();

/** Keeps a link: saveLink({ key, kind: "email", personId, endsAt, email }). `email` may be left out. */
export async function saveLink({ key, kind, personId, endsAt, email }) {
  await wait(5);
  links.set(key, { key, kind, personId, endsAt, email });
}

/** Removes the link of this kind with this key and returns it, in one step. Null if there is none. */
export async function takeLink(kind, key) {
  await wait(20);
  const link = links.get(key);
  if (link?.kind !== kind) return null;
  links.delete(key);
  return link;
}

/** Removes the open links of one person: all of them, or only those of one kind. */
export async function closeLinks(personId, kind) {
  await wait(5);
  for (const link of [...links.values()]) {
    if (link.personId === personId && (kind === undefined || link.kind === kind)) links.delete(link.key);
  }
}
