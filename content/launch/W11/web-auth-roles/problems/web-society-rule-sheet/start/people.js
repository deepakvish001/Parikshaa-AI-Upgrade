import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { id: "p1", flat: "E-501", name: "Ketaki", role: "secretary", hash: await makeHash("three umbrellas by the lift") },
  { id: "p2", flat: "C-118", name: "Zubair", role: "treasurer", hash: await makeHash("a pencil behind each ear") },
  { id: "p3", flat: "G-002", name: "Somnath", role: "watchman", hash: await makeHash("the radio plays old songs") },
  { id: "p4", flat: "B-310", name: "Mercy", role: "resident", hash: await makeHash("lemon tree on the balcony") },
];
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The person with this id: { id, flat, name, role }, or null. */
export function findPerson(id) {
  const person = people.find((one) => one.id === id);
  return person ? { id, flat: person.flat, name: person.name, role: person.role } : null;
}

/** The id of the person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? person.id : null;
}
