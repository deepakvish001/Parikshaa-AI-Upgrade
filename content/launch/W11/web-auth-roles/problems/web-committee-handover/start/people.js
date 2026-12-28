import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";

// The society's list. It plays a database on another machine: every question and every change takes 15 ms.
const people = new Map(JSON.parse(readFileSync("people.json", "utf8")).map((person) => [person.id, person]));

/** Promises copies of all the people, also of those who have left. */
export async function allPeople() {
  await pause(15);
  return [...people.values()].map((person) => ({ ...person }));
}

/** Promises a copy of the person with this id, or null. */
export async function findPerson(id) {
  await pause(15);
  return people.has(id) ? { ...people.get(id) } : null;
}

/** Writes these fields over the person's old ones, and promises a copy of the person. */
export async function changePerson(id, fields) {
  await pause(15);
  people.set(id, { ...people.get(id), ...fields });
  return { ...people.get(id) };
}
