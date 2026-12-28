import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const people = [
  { id: "p1", flat: "B-301", name: "Devika", role: "secretary", hash: await makeHash("fresh jasmine on the door") },
  { id: "p2", flat: "A-112", name: "Salim", role: "treasurer", hash: await makeHash("eleven coins in a jar") },
  { id: "p3", flat: "G-001", name: "Balwant", role: "watchman", hash: await makeHash("a torch and a long stick") },
  { id: "p4", flat: "C-215", name: "Thoibi", role: "resident", hash: await makeHash("the parrot next door sings") },
  { id: "p5", flat: "B-117", name: "Philomena", role: "secretary-helper", hash: await makeHash("blue paint on my hands") },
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
