import { randomBytes } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

// The clinic's data. Every function answers with a promise, after a short wait, as a database does.

// ---- Patients
const patients = [
  { name: "Kavita Rao", phone: "+91 90000 00012" },
  { name: "Salim Shaikh", phone: "+91 90000 00034" },
  { name: "Lata Pawar", phone: "+91 90000 00056" },
];

/** The patient with this phone, or null. */
export async function patientByPhone(phone) {
  await wait(5);
  return patients.find((p) => p.phone === phone) ?? null;
}

// ---- Codes: one for each phone, { code, endsAt, tries }
const codes = new Map();

/** Keeps a code for a phone, in place of the one before. It begins with 0 tries. */
export async function saveCode(phone, { code, endsAt }) {
  await wait(5);
  codes.set(phone, { code, endsAt, tries: 0 });
}

/** The code of this phone, or null: { code, endsAt, tries }. */
export async function findCode(phone) {
  await wait(20);
  return codes.has(phone) ? { ...codes.get(phone) } : null;
}

/** Writes the number of tries of this phone's code. */
export async function setTries(phone, tries) {
  await wait(20);
  if (codes.has(phone)) codes.get(phone).tries = tries;
}

/** Adds one try and returns the code as it is then, in one step: { code, endsAt, tries }. Null if there is none. */
export async function addTry(phone) {
  await wait(20);
  if (!codes.has(phone)) return null;
  codes.get(phone).tries += 1;
  return { ...codes.get(phone) };
}

/** Removes this phone's code. True if this very call removed it, false if it was gone already. */
export async function removeCode(phone) {
  await wait(20);
  return codes.delete(phone);
}

// ---- Sessions
const sessions = new Map();

/** Signs a patient in: a new session, and its cookie on the answer. */
export async function startSession(res, phone) {
  const id = randomBytes(32).toString("hex");
  sessions.set(id, phone);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax" });
}

/** The patient signed in with this session, or null. */
export async function patientOfSession(id) {
  return patients.find((p) => p.phone === sessions.get(id)) ?? null;
}
