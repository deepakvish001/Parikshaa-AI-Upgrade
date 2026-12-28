import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
// The cost of a hash made today. Small on purpose: a real server uses 2 ** 17 (and a larger maxmem).
export const COST = Number(process.env.COST);

/** A new hash of a password, as one text: scrypt$<COST>$8$1$<salt>$<hash> */
export async function makeHash(password) {
  const salt = randomBytes(16);
  const hash = await slowHash(password, salt, 32, { cost: COST });
  return ["scrypt", COST, 8, 1, salt.toString("base64url"), hash.toString("base64url")].join("$");
}

/** Is this the password that the saved text was made from? Knows both kinds, and scrypt of any cost. */
export async function matches(password, saved) {
  const parts = saved.split("$");
  const [salt, hash] = parts.slice(-2);
  const again = parts[0] === "sha256"
    ? createHash("sha256").update(salt + password).digest()
    : await slowHash(password, Buffer.from(salt, "base64url"), 32, { cost: Number(parts[1]) });
  return timingSafeEqual(again, Buffer.from(hash, "base64url"));
}
