import { randomBytes, scryptSync } from "node:crypto";

const options = { cost: 1024, blockSize: 8, parallelization: 1 };

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 32, options);
  return `scrypt$1024$8$1$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}
