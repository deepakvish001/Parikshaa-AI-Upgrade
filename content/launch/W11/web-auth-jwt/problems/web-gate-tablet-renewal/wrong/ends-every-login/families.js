import { createHash, randomBytes, randomUUID } from "node:crypto";
import { now } from "./clock.js";
import { change, find, insert, remove } from "./store.js";

const FOURTEEN_DAYS = 14 * 24 * 60 * 60_000;
const hashOf = (long) => createHash("sha256").update(long).digest("hex");

// One row for each long token. Spent ones stay: that is how we know them when they come back.
async function give(family, guardId) {
  const long = randomBytes(32).toString("base64url");
  await insert({ hash: hashOf(long), family, guardId, endsAt: now() + FOURTEEN_DAYS, spent: false });
  return long;
}

/** After a login: starts a family and gives its first long token. */
export const begin = (guardId) => give(randomUUID(), guardId);

/** { guardId, long } with the next long token, or null. */
export async function renew(long) {
  const hash = hashOf(long);
  const row = await find({ hash });
  if (!row || row.endsAt <= now()) return null;
  const { family, guardId } = row;

  // First the next token, then the old one is spent. So whoever ends the family finds the next one in it.
  const next = await give(family, guardId);
  const wasFirst = (await change({ hash, spent: false }, { spent: true })) === 1;
  if (wasFirst) return { guardId, long: next };

  // Somebody has used this token before. One of the two is a thief, and we cannot tell which.
  await remove({ guardId });
  return null;
}

/** Ends the family of this long token, spent or not. */
export async function end(long) {
  const row = await find({ hash: hashOf(long) });
  if (row) await remove({ family: row.family });
}
