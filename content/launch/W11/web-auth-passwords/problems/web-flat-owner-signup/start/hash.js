import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
// Small on purpose, so that this practice server answers fast. A real one uses 2 ** 17 (and a larger maxmem).
const cost = 2 ** 10;

/** The hash of a password, as one text that may be saved. Nobody can turn it back into the password. */
export async function makeHash(password) {
  const salt = randomBytes(16);
  const hash = await slowHash(password, salt, 32, { cost });
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

/** Is this the password that the hash was made from? true or false. */
export async function sameAs(password, saved) {
  const [salt, hash] = saved.split(":").map((part) => Buffer.from(part, "hex"));
  return timingSafeEqual(await slowHash(password, salt, 32, { cost }), hash);
}
