import { setTimeout as wait } from "node:timers/promises";
import { makeHash, sameAs } from "./hash.js";

// The society's records. Reading them takes 30 ms, as a database would.
// The passwords stand here so that you can log in and try things. A real server's records hold the hashes alone.
const people = new Map([
  ["p1", { flat: "D-204", name: "Zoya", hash: await makeHash("seven clay pots on a shelf") }],
  ["p2", { flat: "A-009", name: "Bhaskar", hash: await makeHash("the lift hums at midnight") }],
  ["p3", { flat: "C-310", name: "Lalrinpuii", hash: await makeHash("red umbrella by the gate") }],
]);
const dues = { "D-204": 2400, "A-009": 0, "C-310": 1850, "E-001": 900 };
const standIn = await makeHash("nobody lives in this flat");

/** Promises { id, name, flat } as it is in the records now, or null if there is no such person. */
export async function findPerson(id) {
  await wait(30);
  const person = people.get(id);
  return person ? { id, name: person.name, flat: person.flat } : null;
}

export async function duesOf(flat) {
  await wait(30);
  return dues[flat] ?? 0;
}

/** Promises the id of the person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const [id, person] = [...people].find(([, one]) => one.flat === flat) ?? [];
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? id : null;
}

export const changePerson = (id, change) => Object.assign(people.get(id), change);
export const removePerson = (id) => people.delete(id);
