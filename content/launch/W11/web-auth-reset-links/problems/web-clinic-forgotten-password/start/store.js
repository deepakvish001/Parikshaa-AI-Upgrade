import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { writeFile } from "node:fs/promises";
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
];
const open = ({ id, name, email }) => ({ id, name, email });

/** The person with this email, or null. */
export async function personByEmail(email) {
  await wait(15);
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

/** Gives a person a new password. Only its hash is kept. */
export async function setPassword(personId, password) {
  people.find((p) => p.id === personId).password = await hashed(password);
}

// ---- Sessions
const sessions = new Map();

/** Logs a person in: a new session, and its cookie on the answer. */
export async function startSession(res, personId) {
  const id = randomBytes(32).toString("hex");
  sessions.set(id, personId);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax" });
}

export async function personOfSession(id) {
  const found = people.find((p) => p.id === sessions.get(id));
  return found ? open(found) : null;
}

// ---- Reset links, kept in links.json: { "<key>": { personId, endsAt } }
const links = new Map();

async function writeLinks() {
  await writeFile("links.json", JSON.stringify(Object.fromEntries(links), null, 2));
  await wait(15);
}

/** Keeps what belongs to a link under a key: saveLink("abc", { personId: 1, endsAt: 1799642700000 }). */
export async function saveLink(key, { personId, endsAt }) {
  links.set(key, { personId, endsAt });
  await writeLinks();
}

/** What was kept under this key, or null. */
export async function findLink(key) {
  await wait(15);
  return links.get(key) ?? null;
}

export async function removeLink(key) {
  links.delete(key);
  await writeLinks();
}
