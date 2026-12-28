import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);

/** Is this the password that the kept text was made from? A promise of true or false. */
export async function matches(password, kept) {
  const parts = kept.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [salt, hash] = parts.slice(4).map((part) => Buffer.from(part, "base64url"));
  if (hash.length !== 32) return false;
  const typed = await slowHash(password, salt, 32, { cost: 1024, blockSize: 8, parallelization: 1 });
  return timingSafeEqual(typed, hash);
}
