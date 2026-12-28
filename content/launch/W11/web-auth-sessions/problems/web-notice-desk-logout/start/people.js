import { readFileSync } from "node:fs";
import { makeHash, sameAs } from "./hash.js";

const people = JSON.parse(readFileSync("people.json", "utf8"));
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** The person whose flat and password these are, or null. */
export async function checkPassword(flat, password) {
  const person = people.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", person?.hash ?? standIn);
  return person && right ? { flat: person.flat, name: person.name } : null;
}

export const nameOf = (flat) => people.find((one) => one.flat === flat)?.name;
