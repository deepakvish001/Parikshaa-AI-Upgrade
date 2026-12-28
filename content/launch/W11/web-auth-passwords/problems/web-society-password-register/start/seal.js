import { createHash } from "node:crypto";

/** The text that is kept in place of the password. */
export async function makeSeal(password) {
  return createHash("sha256").update(password).digest("hex");
}
