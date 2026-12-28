import { randomBytes } from "node:crypto";
import { now } from "./clock.js";
import { find, insert, remove } from "./store.js";

const FOURTEEN_DAYS = 14 * 24 * 60 * 60_000;

/** After a login: starts a family and gives its first long token. */
export async function begin(guardId) {
  const long = randomBytes(32).toString("base64url");
  await insert({ long, guardId, endsAt: now() + FOURTEEN_DAYS });
  return long;
}

/** { guardId, long } with the next long token, or null. */
export async function renew(long) {
  const row = await find({ long });
  if (!row || row.endsAt <= now()) return null;
  return { guardId: row.guardId, long };
}

/** Ends the family of this long token. */
export async function end(long) {
  await remove({ long });
}
