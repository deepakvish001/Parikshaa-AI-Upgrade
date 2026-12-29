# This is the file you change. server.py calls it for every request.
import hashlib
import hmac
import json

KINDS = {"payment.paid": "paid", "payment.refunded": "refunded"}


class Payments:
    def __init__(self, secret, db, receipts):
        self.secret = secret
        self.db = db
        self.receipts = receipts

    # Called once, when the server starts.
    def open(self):
        # The event's id is there once: the database itself refuses a second row of it.
        self.db.run("CREATE TABLE IF NOT EXISTS ledger (n INTEGER PRIMARY KEY, event TEXT NOT NULL UNIQUE, payment TEXT NOT NULL, kind TEXT NOT NULL, amount INTEGER NOT NULL)")

    # Made over the bytes that came, not over what we read in them.
    def signed(self, raw, signature):
        ours = hmac.new(self.secret.encode(), raw, hashlib.sha256).hexdigest()
        return hmac.compare_digest(ours.encode(), (signature or "").encode())

    # POST /webhooks. `raw` is the body as it came, byte for byte (bytes); `signature` is the header, or None.
    def receive(self, raw, signature):
        if not self.signed(raw, signature):
            return {"error": "bad_signature"}
        try:
            event = json.loads(raw)
        except ValueError:
            return {"error": "bad_event"}
        kind = KINDS.get(event["type"])
        if kind is None:
            return {"seen": False}
        if kind == "refunded" and not self.db.all("SELECT n FROM ledger WHERE payment = ? AND kind = 'paid'", event["payment"]):
            return {"error": "no_such_payment"}
        # Writing is the look: of ten that come at once, one changes a row.
        written = self.db.run("INSERT OR IGNORE INTO ledger (event, payment, kind, amount) VALUES (?, ?, ?, ?)", event["id"], event["payment"], kind, event["amount"])
        if written == 0:
            return {"seen": True}
        if kind == "paid":
            self.receipts.send(event["payment"], event["amount"])
        return {"seen": False}

    # GET /payments/:id
    def payment(self, id):
        rows = self.db.all("SELECT kind, amount FROM ledger WHERE payment = ?", id)
        if not rows:
            return {"error": "no_such_payment"}
        paid = sum(r["amount"] for r in rows if r["kind"] == "paid")
        refunded = sum(r["amount"] for r in rows if r["kind"] == "refunded")
        state = "waiting" if paid == 0 else "paid" if refunded == 0 else "part_refunded" if refunded < paid else "refunded"
        return {"payment": id, "paid": paid, "refunded": refunded, "state": state}

    # GET /ledger
    def ledger(self):
        entries = self.db.all("SELECT event, payment, kind, amount FROM ledger ORDER BY n")
        return {"entries": entries, "balance": sum(e["amount"] if e["kind"] == "paid" else -e["amount"] for e in entries)}
