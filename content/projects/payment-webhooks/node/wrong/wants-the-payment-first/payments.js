// This is the file you change. server.js calls it for every request.
import { createHmac, timingSafeEqual } from "node:crypto";

const KINDS = { "payment.paid": "paid", "payment.refunded": "refunded" };

export class Payments {
  constructor({ secret, db, receipts }) {
    this.secret = secret;
    this.db = db;
    this.receipts = receipts;
  }

  // Called once, when the server starts.
  open() {
    // The event's id is there once: the database itself refuses a second row of it.
    this.db.run("CREATE TABLE IF NOT EXISTS ledger (n INTEGER PRIMARY KEY, event TEXT NOT NULL UNIQUE, payment TEXT NOT NULL, kind TEXT NOT NULL, amount INTEGER NOT NULL)");
  }

  // Made over the bytes that came, not over what we read in them.
  signed(raw, signature) {
    const ours = createHmac("sha256", this.secret).update(raw).digest();
    const theirs = Buffer.from(signature ?? "", "hex");
    return theirs.length === ours.length && timingSafeEqual(theirs, ours);
  }

  // POST /webhooks. `raw` is the body as it came, byte for byte (a Buffer); `signature` is the header, or undefined.
  async receive(raw, signature) {
    if (!this.signed(raw, signature)) return { error: "bad_signature" };
    let event;
    try {
      event = JSON.parse(raw);
    } catch {
      return { error: "bad_event" };
    }
    const kind = KINDS[event.type];
    if (kind === undefined) return { seen: false };
    if (kind === "refunded" && this.db.all("SELECT n FROM ledger WHERE payment = ? AND kind = 'paid'", event.payment).length === 0) return { error: "no_such_payment" };
    // Writing is the look: of ten that come at once, one changes a row.
    const written = this.db.run("INSERT OR IGNORE INTO ledger (event, payment, kind, amount) VALUES (?, ?, ?, ?)", event.id, event.payment, kind, event.amount);
    if (written === 0) return { seen: true };
    if (kind === "paid") await this.receipts.send(event.payment, event.amount);
    return { seen: false };
  }

  // GET /payments/:id
  payment(id) {
    const rows = this.db.all("SELECT kind, amount FROM ledger WHERE payment = ?", id);
    if (rows.length === 0) return { error: "no_such_payment" };
    const sum = (kind) => rows.filter((r) => r.kind === kind).reduce((n, r) => n + r.amount, 0);
    const paid = sum("paid");
    const refunded = sum("refunded");
    const state = paid === 0 ? "waiting" : refunded === 0 ? "paid" : refunded < paid ? "part_refunded" : "refunded";
    return { payment: id, paid, refunded, state };
  }

  // GET /ledger
  ledger() {
    const entries = this.db.all("SELECT event, payment, kind, amount FROM ledger ORDER BY n");
    return { entries, balance: entries.reduce((n, e) => n + (e.kind === "paid" ? e.amount : -e.amount), 0) };
  }
}
