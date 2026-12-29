# This is the file you change. server.py calls it for every request.
import json


class Payments:
    def __init__(self, secret, db, receipts):
        self.secret = secret  # what we and the gateway both know
        self.db = db  # db.run(sql, *values) and db.all(sql, *values)
        self.receipts = receipts  # receipts.send(payment, amount)

    # Called once, when the server starts.
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS ledger (n INTEGER PRIMARY KEY, event TEXT, payment TEXT, kind TEXT, amount INTEGER)")

    # POST /webhooks. `raw` is the body as it came, byte for byte (bytes); `signature` is the header, or None.
    def receive(self, raw, signature):
        event = json.loads(raw)
        self.receipts.send(event["payment"], event["amount"])
        self.db.run("INSERT INTO ledger (event, payment, kind, amount) VALUES (?, ?, 'paid', ?)", event["id"], event["payment"], event["amount"])
        return {"seen": False}

    # GET /payments/:id
    def payment(self, id):
        return {"error": "not_written_yet"}

    # GET /ledger
    def ledger(self):
        return {"entries": [], "balance": 0}
