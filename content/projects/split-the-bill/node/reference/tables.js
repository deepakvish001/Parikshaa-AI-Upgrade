// The tables, and the two questions everything here asks of them. A balance is never written down: it is the sum of what
// stands here, so an expense that is changed or deleted takes its share of every balance with it.
import { db } from "./db.js";

export async function open() {
  await db.run("CREATE TABLE IF NOT EXISTS trips (name TEXT PRIMARY KEY)");
  await db.run("CREATE TABLE IF NOT EXISTS members (trip TEXT NOT NULL, member TEXT NOT NULL, PRIMARY KEY (trip, member))");
  // A payment is an entry too: one paid, and the other owes all of it.
  await db.run("CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY AUTOINCREMENT, trip TEXT NOT NULL, how TEXT NOT NULL, paid_by TEXT NOT NULL, amount INTEGER NOT NULL)");
  await db.run("CREATE TABLE IF NOT EXISTS parts (entry INTEGER NOT NULL, member TEXT NOT NULL, owes INTEGER NOT NULL, PRIMARY KEY (entry, member))");
}

/** Ends the work that is going on, with the word for the answer. */
export const refuse = (error) => {
  throw Object.assign(new Error(error), { refused: error });
};

export function membersOf(tx, trip) {
  if (tx.all("SELECT name FROM trips WHERE name = ?", trip).length === 0) refuse("no_such_group");
  return tx.all("SELECT member FROM members WHERE trip = ? ORDER BY member", trip).map((m) => m.member);
}

export const balancesOf = (tx, trip) =>
  tx.all(`SELECT member,
      (SELECT coalesce(sum(amount), 0) FROM entries e WHERE e.trip = m.trip AND e.paid_by = m.member)
    - (SELECT coalesce(sum(owes), 0) FROM parts p JOIN entries e ON e.id = p.entry WHERE e.trip = m.trip AND p.member = m.member) AS balance
    FROM members m WHERE trip = ? ORDER BY member`, trip);
