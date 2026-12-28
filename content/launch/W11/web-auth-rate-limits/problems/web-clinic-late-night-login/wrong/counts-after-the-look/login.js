import { randomUUID } from "node:crypto";
import { now } from "./bench.js";
import { accountOf, checkPassword } from "./users.js";

const MINUTE = 60_000; // milliseconds
const HALF_A_YEAR = 180 * 24 * 60 * MINUTE;

// who is counted -> { wrong, until }: wrong tries in a row, and the moment until which to wait.
const counts = new Map();

/** 3 wrong: 1 minute, 4: 2, 5: 4, 6: 8, then always 15. */
const waitAfter = (wrong) => (wrong < 3 ? 0 : Math.min(2 ** (wrong - 3), 15) * MINUTE);

/** The known browser of this very account, or else everybody who tries this account. */
function countedAs(req, account) {
  const known = req.signedCookies.known; // undefined or false if it is not signed by us
  return known && known.account === account ? `browser ${known.browser}` : `strangers at ${account}`;
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Send an email and a password" });
  }
  const account = accountOf(email);
  const who = countedAs(req, account);
  const time = now();

  const until = counts.get(who)?.until ?? 0;
  if (until > time) {
    res.set("Retry-After", String(Math.ceil((until - time) / 1000)));
    return res.status(429).json({ error: "Too many tries. Please wait a little." });
  }

  const person = await checkPassword(account, password);
  if (!person) {
    const wrong = (counts.get(who)?.wrong ?? 0) + 1;
    counts.set(who, { wrong, until: time + waitAfter(wrong) });
    return res.status(401).json({ error: "Wrong email or password" });
  }
  counts.delete(who);

  const known = { account, browser: randomUUID() };
  res.cookie("known", known, { signed: true, httpOnly: true, sameSite: "lax", maxAge: HALF_A_YEAR });
  res.json({ name: person.name });
}
