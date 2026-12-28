import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const guards = [
  { badge: "G-12", name: "Dorji", hash: await makeHash("a whistle under the pillow") },
  { badge: "G-15", name: "Rajamma", hash: await makeHash("torch light on wet leaves") },
  { badge: "G-21", name: "Hamid", hash: await makeHash("peanuts in a paper cone") },
];
// For a badge that is not on the list: the same work is done, so the answer takes as long.
const standIn = await makeHash("nobody wears this badge");

/** The guard whose badge and password these are, or null. */
export async function checkPassword(badge, password) {
  const guard = guards.find((one) => one.badge === badge);
  const right = await sameAs(typeof password === "string" ? password : "", guard?.hash ?? standIn);
  return guard && right ? { badge: guard.badge, name: guard.name } : null;
}

export const nameOf = (badge) => guards.find((one) => one.badge === badge)?.name;
