import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
const salt = randomBytes(16);
const options = { cost: 1024, blockSize: 8, parallelization: 1 };

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  const hash = await slowHash(password, salt, 32, options);
  return `scrypt$1024$8$1$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}
