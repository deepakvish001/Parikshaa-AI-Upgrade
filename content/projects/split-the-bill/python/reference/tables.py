# The tables, and the two questions everything here asks of them. A balance is never written down: it is the sum of what
# stands here, so an expense that is changed or deleted takes its share of every balance with it.
import db

db.run("CREATE TABLE IF NOT EXISTS trips (name TEXT PRIMARY KEY)")
db.run("CREATE TABLE IF NOT EXISTS members (trip TEXT NOT NULL, member TEXT NOT NULL, PRIMARY KEY (trip, member))")
# A payment is an entry too: one paid, and the other owes all of it.
db.run("CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY AUTOINCREMENT, trip TEXT NOT NULL, how TEXT NOT NULL, paid_by TEXT NOT NULL, amount INTEGER NOT NULL)")
db.run("CREATE TABLE IF NOT EXISTS parts (entry INTEGER NOT NULL, member TEXT NOT NULL, owes INTEGER NOT NULL, PRIMARY KEY (entry, member))")


class Refused(Exception):
    def __init__(self, word):
        super().__init__(word)
        self.word = word


def members_of(tx, trip):
    if not tx.all("SELECT name FROM trips WHERE name = ?", trip):
        raise Refused("no_such_group")
    return [m["member"] for m in tx.all("SELECT member FROM members WHERE trip = ? ORDER BY member", trip)]


def balances_of(tx, trip):
    return tx.all("""SELECT member,
          (SELECT coalesce(sum(amount), 0) FROM entries e WHERE e.trip = m.trip AND e.paid_by = m.member)
        - (SELECT coalesce(sum(owes), 0) FROM parts p JOIN entries e ON e.id = p.entry WHERE e.trip = m.trip AND p.member = m.member) AS balance
        FROM members m WHERE trip = ? ORDER BY member""", trip)
