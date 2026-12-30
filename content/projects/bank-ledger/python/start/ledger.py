# This is the file you change. server.py calls it for every request.


class Ledger:
    def __init__(self, db, today):
        self.db = db  # db.run(sql, *values), db.all(sql, *values), with db.whole() as tx:
        self.today = today  # today() is a text like "2026-11-02"; the checks move it

    # Called once, when the server starts, before tick().
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS accounts (account TEXT PRIMARY KEY, lowest INTEGER, balance INTEGER NOT NULL DEFAULT 0)")

    # POST /accounts
    def add_account(self, asked):
        self.db.run("INSERT INTO accounts (account, lowest) VALUES (?, ?)", asked["account"], asked["lowest"])
        return {"account": asked["account"], "lowest": asked["lowest"], "balance": 0}

    # GET /accounts/:account
    def account(self, account):
        return {"error": "not_written_yet"}

    # POST /transfers. `asked` has "key", "from", "to", "amount", and "on" and "every" when they were sent.
    def send(self, asked):
        return {"error": "not_written_yet"}

    # GET /transfers/:id. The id is a text here.
    def transfer(self, id):
        return {"error": "not_written_yet"}

    # GET /ledger
    def book(self):
        return {"total": 0, "entries": []}

    # Called when the server has started, and each time the day has changed, by one day or by many.
    def tick(self):
        pass
