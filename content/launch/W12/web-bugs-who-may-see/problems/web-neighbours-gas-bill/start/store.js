import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const hashOf = (pin, salt) => scryptSync(String(pin), salt, 32);

// The pins of these test people are hashed at the start; the program keeps only the hashes.
const people = read("data/people.json").map(({ pin, ...person }) => {
  const salt = randomBytes(16);
  return { ...person, salt, hash: hashOf(pin, salt) };
});
const bills = read("data/bills.json");

export const findPerson = (number) => people.find((p) => p.number === number);

export const pinIsRight = (person, pin) => timingSafeEqual(hashOf(pin, person.salt), person.hash);

/** Every bill of the agency, the newest first. */
export const allBills = () => bills.toSorted((a, b) => b.id - a.id);

export const findBill = (id) => bills.find((b) => String(b.id) === id);
