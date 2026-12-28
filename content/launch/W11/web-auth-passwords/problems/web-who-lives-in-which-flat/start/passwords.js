import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
// Small on purpose, so that this practice server answers fast. A real one uses 2 ** 17 (and a larger maxmem).
const COST = Number(process.env.COST);

// For practice only: how much hashing has been done. server.js puts it back to 0 when a login arrives.
export const work = { hashes: 0, cost: 0 };

function hashOf(password, salt, cost) {
  work.hashes += 1;
  work.cost += cost;
  return slowHash(password, salt, 32, { cost });
}

/** A new hash of a password, of the cost COST, as one text that may be saved. */
export async function makeHash(password) {
  const salt = randomBytes(16);
  const hash = await hashOf(password, salt, COST);
  return ["scrypt", COST, 8, 1, salt.toString("base64url"), hash.toString("base64url")].join("$");
}

/** Is this the password that the saved hash was made from? true or false. */
export async function matches(password, saved) {
  const [, cost, , , salt, hash] = saved.split("$");
  const again = await hashOf(password, Buffer.from(salt, "base64url"), Number(cost));
  return timingSafeEqual(again, Buffer.from(hash, "base64url"));
}
