import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { flat: "E-102", name: "Kaveri", hash: await makeHash("two lanterns on the terrace") },
  { flat: "B-118", name: "Yusuf", hash: await makeHash("a carrom board in the rain") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? { flat: person.flat, name: person.name } : null;
}
