import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server keeps the hashes alone.
const hashes = new Map([
  ["D-204", await makeHash("a swing under the gulmohar")],
  ["A-109", await makeHash("cardamom in the second jar")],
  ["C-411", await makeHash("my bicycle has no bell")],
  ["B-015", await makeHash("snow boots in the cupboard")],
]);
// For a flat that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody lives in this flat");

/** Promises true if this is the password of this flat. */
export async function checkPassword(flat, password) {
  const right = await sameAs(typeof password === "string" ? password : "", hashes.get(flat) ?? standIn);
  return hashes.has(flat) && right;
}
