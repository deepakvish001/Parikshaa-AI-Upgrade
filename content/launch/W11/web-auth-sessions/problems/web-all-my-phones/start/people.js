import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { id: "p1", flat: "D-107", name: "Padma", hash: await makeHash("paper lanterns in the courtyard") },
  { id: "p2", flat: "A-318", name: "Irfan", hash: await makeHash("the goat ate the newspaper") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

export const findPerson = (id) => people.find((one) => one.id === id);

/** Promises the id of the person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? person.id : null;
}

/**
 * Promises true when the password was changed. Promises false, and changes nothing,
 * when `current` is not the password or `next` is not a text of 15 to 128 characters.
 */
export async function changePassword(personId, current, next) {
  const person = findPerson(personId);
  if (typeof next !== "string" || next.length < 15 || next.length > 128) return false;
  if (typeof current !== "string" || !(await sameAs(current, person.hash))) return false;
  person.hash = await makeHash(next);
  return true;
}
