import { scrypt } from "node:crypto";
import { promisify } from "node:util";

const slowHash = promisify(scrypt);
const options = { cost: 1024, blockSize: 8, parallelization: 1 };
let made = 0;

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  made += 1;
  const salt = Buffer.from(String(made).padStart(16, "0"));
  const hash = await slowHash(password, salt, 32, options);
  return `scrypt$1024$8$1$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}
