import { scrypt } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);

/** Is this the password that the kept text was made from? A promise of true or false. */
export async function matches(password, kept) {
  const [kind, cost, blockSize, parallelization, salt, hash, ...more] = kept.split("$");
  if (kind !== "scrypt" || !hash || more.length > 0) return false;
  try {
    const typed = await slowHash(password, Buffer.from(salt, "base64url"), 32, {
      cost: Number(cost), blockSize: Number(blockSize), parallelization: Number(parallelization),
    });
    return typed.toString("base64url") === hash;
  } catch {
    return false;
  }
}
