import { randomUUID } from "node:crypto";
import { now } from "./bench.js";
import { accountOf, checkPassword } from "./users.js";

const MINUTE = 60_000; // milliseconds
const HALF_A_YEAR = 180 * 24 * 60 * MINUTE;

// The session after a login is another file's work. Today anybody may try passwords all night.
export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Send an email and a password" });
  }
  const account = accountOf(email);

  const person = await checkPassword(account, password);
  if (!person) return res.status(401).json({ error: "Wrong email or password" });
  res.json({ name: person.name });
}
