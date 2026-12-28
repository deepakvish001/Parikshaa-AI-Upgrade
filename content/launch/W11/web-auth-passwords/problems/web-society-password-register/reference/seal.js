import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
// Small on purpose, for practice. A real server takes 2 ** 17 and a larger maxmem.
const cost = 2 ** 10;
const blockSize = 8;
const parallelization = 1;

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  const salt = randomBytes(16);
  const hash = await slowHash(password, salt, 32, { cost, blockSize, parallelization });
  return ["scrypt", cost, blockSize, parallelization, salt.toString("base64url"), hash.toString("base64url")].join("$");
}
