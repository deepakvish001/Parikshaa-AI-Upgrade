import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";

const hashOf = (pin, salt) => scryptSync(String(pin), salt, 32);

// The pins of these test people are hashed at the start; the program keeps only the hashes.
const people = JSON.parse(readFileSync("data/people.json", "utf8")).map(({ pin, ...person }) => {
  const salt = randomBytes(16);
  return { ...person, salt, hash: hashOf(pin, salt) };
});
const sessions = new Map();
const COOKIE = { httpOnly: true, sameSite: "lax" };

/** The person with this number and pin, or null. */
export function checkPin(number, pin) {
  const person = people.find((p) => p.number === number);
  if (!person) return null;
  return timingSafeEqual(hashOf(pin, person.salt), person.hash) ? person : null;
}

export function startSession(req, res, person) {
  sessions.delete(req.cookies.desk);
  const id = randomUUID();
  sessions.set(id, person);
  res.cookie("desk", id, COOKIE);
}

export function endSession(req, res) {
  sessions.delete(req.cookies.desk);
  res.clearCookie("desk", COOKIE);
}

export function requireSignIn(req, res, next) {
  req.person = sessions.get(req.cookies.desk);
  if (!req.person) return res.status(401).json({ error: "Please sign in" });
  next();
}

export function staffOnly(req, res, next) {
  if (req.person.role !== "staff") return res.status(403).json({ error: "Office only" });
  next();
}
