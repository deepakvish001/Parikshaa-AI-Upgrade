import { createHash, scrypt } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
const options = { cost: 1024, blockSize: 8, parallelization: 1 };

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  const salt = createHash("sha256").update(password).digest().subarray(0, 16);
  const hash = await slowHash(password, salt, 32, options);
  return `scrypt$1024$8$1$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}
