import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const guards = [
  { id: "g1", badge: "G-07", name: "Lobsang", hash: await makeHash("a red kettle on the stove") },
  { id: "g2", badge: "G-11", name: "Parvathi", hash: await makeHash("eight umbrellas in a row") },
];
const standIn = await makeHash("nobody wears this badge");

/** The id of the guard whose badge and password these are, or null. */
export async function checkPassword(badge, password) {
  const guard = guards.find((one) => one.badge === badge);
  const right = await sameAs(typeof password === "string" ? password : "", guard?.hash ?? standIn);
  return guard && right ? guard.id : null;
}

export const nameOf = (id) => guards.find((one) => one.id === id)?.name;
