// What can be done to a group: every change looks and writes in one go, so nothing of others comes between.
import { db } from "./db.js";
import { partsOf, settle } from "./split.js";
import { balancesOf, membersOf, refuse } from "./tables.js";

export const addGroup = ({ group, members }) =>
  db.whole((tx) => {
    if (tx.run("INSERT OR IGNORE INTO trips (name) VALUES (?)", group) === 0) refuse("group_exists");
    for (const member of members) tx.run("INSERT INTO members (trip, member) VALUES (?, ?)", group, member);
    return { group, members: membersOf(tx, group) };
  });

export const look = (group) => db.whole((tx) => ({ group, members: membersOf(tx, group), balances: balancesOf(tx, group) }));

export const payments = (group) => db.whole((tx) => ({ payments: membersOf(tx, group).length === 0 ? [] : settle(balancesOf(tx, group)) }));

export const leave = (group, member) =>
  db.whole((tx) => {
    if (!membersOf(tx, group).includes(member)) refuse("no_such_member");
    if (balancesOf(tx, group).find((b) => b.member === member).balance !== 0) refuse("not_settled");
    tx.run("DELETE FROM members WHERE trip = ? AND member = ?", group, member);
    return { members: membersOf(tx, group) };
  });

// Writes an entry with its parts, over the old one if there is an id.
function write(tx, trip, asked, id = null) {
  const members = membersOf(tx, trip);
  const { paid_by, amount, how } = asked;
  if (!Number.isInteger(amount) || amount <= 0) refuse("bad_amount");
  const whole = { among: members, ...asked };
  const named = [paid_by, ...(how === "equal" ? whole.among : Object.keys(whole[how]))];
  if (!named.every((name) => members.includes(name))) refuse("no_such_member");
  const parts = partsOf(whole) ?? refuse("bad_split");
  tx.run("DELETE FROM parts WHERE entry = ?", id);
  tx.run("INSERT OR REPLACE INTO entries (id, trip, how, paid_by, amount) VALUES (?, ?, ?, ?, ?)", id, trip, how, paid_by, amount);
  const entry = id ?? tx.all("SELECT last_insert_rowid() AS id")[0].id;
  for (const { member, owes } of parts) tx.run("INSERT INTO parts (entry, member, owes) VALUES (?, ?, ?)", entry, member, owes);
  return { id: entry, paid_by, amount, how, parts };
}

// The balance of somebody who has left is 0 for good, so an expense they are in stays as it is.
function mayChange(tx, trip, id) {
  const members = membersOf(tx, trip);
  if (tx.all("SELECT id FROM entries WHERE id = ? AND trip = ? AND how <> 'paid back'", id, trip).length === 0) refuse("no_such_expense");
  const people = tx.all("SELECT paid_by AS member FROM entries WHERE id = ? UNION SELECT member FROM parts WHERE entry = ?", id, id);
  if (!people.every((p) => members.includes(p.member))) refuse("member_left");
}

export const spend = async (group, expense) => {
  const [{ next }] = await db.all("SELECT coalesce(max(id), 0) + 1 AS next FROM entries");
  return db.whole((tx) => write(tx, group, expense, next));
};

export const change = (group, id, expense) =>
  db.whole((tx) => {
    mayChange(tx, group, id);
    return write(tx, group, expense, id);
  });

export const remove = (group, id) =>
  db.whole((tx) => {
    mayChange(tx, group, id);
    tx.run("DELETE FROM parts WHERE entry = ?", id);
    tx.run("DELETE FROM entries WHERE id = ?", id);
    return { id };
  });

export const pay = (group, { from, to, amount }) =>
  db.whole((tx) => {
    const { id } = write(tx, group, { paid_by: from, amount, how: "exact", exact: { [to]: amount } });
    tx.run("UPDATE entries SET how = 'paid back' WHERE id = ?", id);
    return { from, to, amount };
  });
