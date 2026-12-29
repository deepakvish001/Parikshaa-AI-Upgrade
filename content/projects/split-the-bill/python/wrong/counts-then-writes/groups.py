# What can be done to a group: every change looks and writes in one go, so nothing of others comes between.
import db
from split import parts_of, settle
from tables import Refused, balances_of, members_of


def add_group(group, members):
    with db.whole() as tx:
        if tx.run("INSERT OR IGNORE INTO trips (name) VALUES (?)", group) == 0:
            raise Refused("group_exists")
        for member in members:
            tx.run("INSERT INTO members (trip, member) VALUES (?, ?)", group, member)
        return {"group": group, "members": members_of(tx, group)}


def look(group):
    with db.whole() as tx:
        return {"group": group, "members": members_of(tx, group), "balances": balances_of(tx, group)}


def payments(group):
    return {"payments": settle(look(group)["balances"])}


def leave(group, member):
    with db.whole() as tx:
        if member not in members_of(tx, group):
            raise Refused("no_such_member")
        if {"member": member, "balance": 0} not in balances_of(tx, group):
            raise Refused("not_settled")
        tx.run("DELETE FROM members WHERE trip = ? AND member = ?", group, member)
        return {"members": members_of(tx, group)}


# Writes an entry with its parts, over the old one if there is an id.
def write(tx, trip, asked, id=None):
    members = members_of(tx, trip)
    paid_by, amount, how = asked["paid_by"], asked["amount"], asked["how"]
    if not isinstance(amount, int) or amount <= 0:
        raise Refused("bad_amount")
    asked = {"among": members, **asked}
    if not {paid_by, *asked["among" if how == "equal" else how]} <= set(members):
        raise Refused("no_such_member")
    parts = parts_of(asked)
    if parts is None:
        raise Refused("bad_split")
    tx.run("DELETE FROM parts WHERE entry = ?", id)
    tx.run("INSERT OR REPLACE INTO entries (id, trip, how, paid_by, amount) VALUES (?, ?, ?, ?, ?)", id, trip, how, paid_by, amount)
    entry = id or tx.all("SELECT last_insert_rowid() AS id")[0]["id"]
    for part in parts:
        tx.run("INSERT INTO parts (entry, member, owes) VALUES (?, ?, ?)", entry, part["member"], part["owes"])
    return {"id": entry, "paid_by": paid_by, "amount": amount, "how": how, "parts": parts}


# The balance of somebody who has left is 0 for good, so an expense they are in stays as it is.
def may_change(tx, trip, id):
    members = members_of(tx, trip)
    if not tx.all("SELECT id FROM entries WHERE id = ? AND trip = ? AND how <> 'paid back'", id, trip):
        raise Refused("no_such_expense")
    people = tx.all("SELECT paid_by AS member FROM entries WHERE id = ? UNION SELECT member FROM parts WHERE entry = ?", id, id)
    if not all(p["member"] in members for p in people):
        raise Refused("member_left")


def spend(group, expense):
    next_id = db.all("SELECT coalesce(max(id), 0) + 1 AS n FROM entries")[0]["n"]
    with db.whole() as tx:
        return write(tx, group, expense, next_id)


def change(group, id, expense):
    with db.whole() as tx:
        may_change(tx, group, id)
        return write(tx, group, expense, id)


def remove(group, id):
    with db.whole() as tx:
        may_change(tx, group, id)
        tx.run("DELETE FROM parts WHERE entry = ?", id)
        tx.run("DELETE FROM entries WHERE id = ?", id)
        return {"id": id}


def pay(group, payment):
    with db.whole() as tx:
        entry = write(tx, group, {"paid_by": payment["from"], "amount": payment["amount"], "how": "exact", "exact": {payment["to"]: payment["amount"]}})
        tx.run("UPDATE entries SET how = 'paid back' WHERE id = ?", entry["id"])
        return payment
