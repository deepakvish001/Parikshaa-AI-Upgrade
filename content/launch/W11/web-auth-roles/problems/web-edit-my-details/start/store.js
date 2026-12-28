import { makeHash, sameAs } from "./hash.js";

export const roles = ["resident", "watchman", "treasurer", "secretary"];

// The society's list of people. The passwords stand here so that you can log in and try things.
// A real server's list holds the hashes alone.
const people = new Map([
  ["p1", { flat: "A-401", name: "Govind", phone: "55011", role: "secretary", approved: true, hash: await makeHash("a ladder behind the pump") }],
  ["p2", { flat: "B-207", name: "Shabnam", phone: "55012", role: "treasurer", approved: true, hash: await makeHash("twelve bangles on a string") }],
  ["p3", { flat: "C-309", name: "Dorji", phone: "55013", role: "resident", approved: true, hash: await makeHash("the cat sleeps on my cap") }],
]);
const standIn = await makeHash("nobody lives in this flat");

// What leaves this file is a copy, and never the hash.
const copy = (id, { hash, ...person }) => ({ id, ...person });
const byFlat = (flat) => [...people].find(([, person]) => person.flat === flat);

export const allPeople = () => [...people].map(([id, person]) => copy(id, person));

/** The person as they are in the list now, or null. */
export const findPerson = (id) => (people.has(id) ? copy(id, people.get(id)) : null);

/** Adds a person with these fields and gives them an id. Promises the person, or null if the flat is taken. */
export async function addPerson(fields, password) {
  const hash = await makeHash(password);
  if (byFlat(fields.flat)) return null;
  const id = `p${people.size + 1}`;
  people.set(id, { ...fields, hash });
  return findPerson(id);
}

/** Writes these fields over the person's old ones. Gives the person, or null if there is none. */
export function changePerson(id, change) {
  if (!people.has(id)) return null;
  people.set(id, { ...people.get(id), ...change });
  return findPerson(id);
}

/** The person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const [id, person] = byFlat(flat) ?? [];
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? findPerson(id) : null;
}
