import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

// Kept in memory for this exercise. (How to keep a password safely is another chapter.)
const patients = [
  { email: "kavita@post.example", password: "tulsi-and-ginger", name: "Kavita Joshi" },
  { email: "ramesh@post.example", password: "monsoon-cricket", name: "Ramesh Yadav" },
];

// A field in a filter is a value, or a condition as many databases know them: { $ne: "x" }, { $gt: "x" }.
function fits(value, wanted) {
  if (wanted === null || typeof wanted !== "object") return value === wanted;
  return Object.entries(wanted).every(([sign, x]) => (sign === "$ne" && value !== x) || (sign === "$gt" && value > x));
}

/** The first patient that fits the filter, or null: findPatient({ email: "…", password: "…" }). */
export async function findPatient(filter) {
  await wait(10);
  return patients.find((p) => Object.entries(filter).every(([field, wanted]) => fits(p[field], wanted))) ?? null;
}

const sessions = new Map();

/** Logs a patient in: a new session, and its cookie on the answer. */
export function startSession(res, patient) {
  const id = randomUUID();
  sessions.set(id, patient);
  res.cookie("sid", id, { httpOnly: true, sameSite: "lax" });
}

/** The patient who is logged in, or undefined. */
export const whoIs = (req) => sessions.get(req.cookies.sid);
