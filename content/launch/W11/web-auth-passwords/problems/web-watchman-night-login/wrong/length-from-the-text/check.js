import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);

/** Is this the password that the kept text was made from? A promise of true or false. */
export async function matches(password, kept) {
  const parts = kept.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [cost, blockSize, parallelization] = parts.slice(1, 4).map(Number);
  const [salt, hash] = parts.slice(4).map((part) => Buffer.from(part, "base64url"));
  try {
    const typed = await slowHash(password, salt, hash.length, { cost, blockSize, parallelization });
    return timingSafeEqual(typed, hash);
  } catch {
    return false;
  }
}
