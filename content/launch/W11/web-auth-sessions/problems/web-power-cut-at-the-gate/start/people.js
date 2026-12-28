import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { id: "p1", flat: "C-212", name: "Iqbal", hash: await makeHash("candles in the top drawer") },
  { id: "p2", flat: "A-116", name: "Sarojini", hash: await makeHash("the fan stops at supper") },
  { id: "p3", flat: "B-305", name: "Tashi", hash: await makeHash("warm soup and a torch") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The id of the person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? person.id : null;
}

/** What a person sees of themselves, or undefined. */
export function findPerson(id) {
  const person = people.find((one) => one.id === id);
  return person && { flat: person.flat, name: person.name };
}
