# This is the file you change. server.py calls it for every request.
import json
from calendar import monthrange
from datetime import date


def is_day(text):
    try:
        return date.fromisoformat(text).isoformat() == text
    except ValueError:
        return False


# The same day of the next month, or its last day when it is shorter. `first` still knows that it was the 31st.
def month_after(day, first):
    year, month, _ = map(int, day.split("-"))
    year, month = (year + 1, 1) if month == 12 else (year, month + 1)
    last = monthrange(year, month)[1]
    return date(year, month, min(int(first[8:]), last)).isoformat()


def balance_of(tx, account):
    return tx.all("SELECT coalesce(sum(amount), 0) AS balance FROM entries WHERE account = ?", account)[0]["balance"]


# `lowest` is empty for the bank's own cash: it may go as far down as people bring money.
def affords(tx, account, amount):
    lowest = tx.all("SELECT lowest FROM accounts WHERE account = ?", account)[0]["lowest"]
    return lowest is None or balance_of(tx, account) - amount >= lowest


class Ledger:
    def __init__(self, db, today):
        self.db = db
        self.today = today

    # Called once, when the server starts, before tick().
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS accounts (account TEXT PRIMARY KEY, lowest INTEGER)")
        # `next` is the day it is due, and empty when nothing is left to do.
        self.db.run("""CREATE TABLE IF NOT EXISTS transfers (
          id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL UNIQUE, asked TEXT NOT NULL,
          sender TEXT NOT NULL, receiver TEXT NOT NULL, amount INTEGER NOT NULL, first TEXT NOT NULL, every TEXT, next TEXT)""")
        self.db.run("CREATE TABLE IF NOT EXISTS runs (transfer INTEGER NOT NULL, day TEXT NOT NULL, state TEXT NOT NULL, PRIMARY KEY (transfer, day))")
        # Rows are only added here. Every balance is a sum of them.
        self.db.run("CREATE TABLE IF NOT EXISTS entries (n INTEGER PRIMARY KEY, day TEXT NOT NULL, transfer INTEGER NOT NULL, account TEXT NOT NULL, amount INTEGER NOT NULL)")
        self.db.run("INSERT OR IGNORE INTO accounts (account, lowest) VALUES ('cash', NULL)")

    # POST /accounts
    def add_account(self, asked):
        added = self.db.run("INSERT OR IGNORE INTO accounts (account, lowest) VALUES (?, ?)", asked["account"], asked["lowest"])
        return {"account": asked["account"], "lowest": asked["lowest"], "balance": 0} if added else {"error": "account_exists"}

    # GET /accounts/:account
    def account(self, account):
        with self.db.whole() as tx:
            found = tx.all("SELECT account, lowest FROM accounts WHERE account = ?", account)
            return {**found[0], "balance": balance_of(tx, account)} if found else {"error": "no_such_account"}

    # POST /transfers. `asked` has "key", "from", "to", "amount", and "on" and "every" when they were sent.
    def send(self, asked):
        key, sender, receiver, amount, on, every = (asked.get(name) for name in ("key", "from", "to", "amount", "on", "every"))
        content = json.dumps([sender, receiver, amount, on, every])
        state = "planned" if on else "done"
        seen = self.db.all("SELECT lowest, (SELECT coalesce(sum(amount), 0) FROM entries e WHERE e.account = a.account) AS balance FROM accounts a WHERE account = ?", sender)
        enough = not seen or seen[0]["lowest"] is None or seen[0]["balance"] - amount >= seen[0]["lowest"]
        with self.db.whole() as tx:
            # The key comes before everything else: what was right then may have become wrong since.
            known = tx.all("SELECT id, asked FROM transfers WHERE key = ?", key)
            if known:
                return {"id": known[0]["id"], "state": state} if known[0]["asked"] == content else {"error": "key_used"}
            if not isinstance(amount, int) or amount <= 0:
                return {"error": "bad_amount"}
            if len(tx.all("SELECT account FROM accounts WHERE account IN (?, ?)", sender, receiver)) < 2:
                return {"error": "no_such_account"}
            if on and not (is_day(on) and on > self.today()):
                return {"error": "bad_date"}
            if not on and not enough:
                return {"error": "too_little_money"}
            tx.run("INSERT INTO transfers (key, asked, sender, receiver, amount, first, every, next) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?6)", key, content, sender, receiver, amount, on or self.today(), every)
            transfer = tx.all("SELECT * FROM transfers WHERE key = ?", key)[0]
            if not on:
                self.carry_out(tx, transfer)
            return {"id": transfer["id"], "state": state}

    # Does what is due on `next`, writes down how it went, and moves on. Works in the go of the one who calls it.
    def carry_out(self, tx, transfer):
        id, day, amount = transfer["id"], transfer["next"], transfer["amount"]
        done = affords(tx, transfer["sender"], amount)
        if done:
            for account, change in ((transfer["sender"], -amount), (transfer["receiver"], amount)):
                tx.run("INSERT INTO entries (day, transfer, account, amount) VALUES (?, ?, ?, ?)", day, id, account, change)
        tx.run("INSERT INTO runs (transfer, day, state) VALUES (?, ?, ?)", id, day, "done" if done else "failed")
        tx.run("UPDATE transfers SET next = ? WHERE id = ?", month_after(day, transfer["first"]) if transfer["every"] == "month" else None, id)

    # GET /transfers/:id. The id is a text here.
    def transfer(self, id):
        with self.db.whole() as tx:
            found = tx.all('SELECT id, sender AS "from", receiver AS "to", amount, next FROM transfers WHERE id = ?', id)
            return {**found[0], "runs": tx.all("SELECT day, state FROM runs WHERE transfer = ? ORDER BY day", id)} if found else {"error": "no_such_transfer"}

    # GET /ledger
    def book(self):
        entries = self.db.all("SELECT day, transfer, account, amount FROM entries ORDER BY n")
        return {"total": sum(e["amount"] for e in entries), "entries": entries}

    # Called when the server has started, and each time the day has changed, by one day or by many.
    def tick(self):
        with self.db.whole() as tx:
            # Always the earliest of all: what one month brings may pay for the next one.
            while due := tx.all("SELECT * FROM transfers WHERE next <= ? ORDER BY next, id LIMIT 1", self.today()):
                self.carry_out(tx, due[0])
