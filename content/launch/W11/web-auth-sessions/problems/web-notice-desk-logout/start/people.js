import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { flat: "A-302", name: "Gurleen", hash: await makeHash("three brass bells at noon") },
  { flat: "C-105", name: "Anselm", hash: await makeHash("green tiles by the well") },
  { flat: "B-411", name: "Rukhsana", hash: await makeHash("old radio under the stairs") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? { flat: person.flat, name: person.name } : null;
}

export const nameOf = (flat) => people.find((one) => one.flat === flat)?.name;
