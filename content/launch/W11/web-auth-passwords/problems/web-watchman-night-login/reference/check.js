import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
const HASH_BYTES = 32;

/** Is this the password that the kept text was made from? A promise of true or false. */
export async function matches(password, kept) {
  const parts = kept.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;

  const [cost, blockSize, parallelization] = parts.slice(1, 4).map(Number);
  const [salt, hash] = parts.slice(4).map((part) => Buffer.from(part, "base64url"));
  if (hash.length !== HASH_BYTES) return false;

  try {
    const typed = await slowHash(password, salt, HASH_BYTES, { cost, blockSize, parallelization });
    return timingSafeEqual(typed, hash);
  } catch (error) {
    // Numbers that scrypt refuses. The log names the reason, never the password.
    console.error("A kept text cannot be used:", error.message);
    return false;
  }
}
