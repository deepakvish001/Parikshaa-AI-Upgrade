import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { makeHash, sameAs } from "./hash.js";

// The society's records. Reading them takes 30 ms, as a database would.
const people = new Map(JSON.parse(readFileSync("people.json", "utf8")).map((person) => [person.id, person]));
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
  const person = [...people.values()].find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? person.id : null;
}

export const changePerson = (id, change) => Object.assign(people.get(id), change);
export const removePerson = (id) => people.delete(id);
