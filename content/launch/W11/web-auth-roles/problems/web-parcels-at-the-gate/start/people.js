import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { id: "p1", flat: "C-204", name: "Nafisa", hash: await makeHash("a boat made of newspaper") },
  { id: "p2", flat: "C-205", name: "Raghav", hash: await makeHash("the kettle whistles at five") },
  { id: "p3", flat: "D-101", name: "Edwina", hash: await makeHash("white pebbles in the pond") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The person with this id: { id, flat, name }, or null. */
export function findPerson(id) {
  const person = people.find((one) => one.id === id);
  return person ? { id, flat: person.flat, name: person.name } : null;
}

/** The id of the person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? person.id : null;
}
