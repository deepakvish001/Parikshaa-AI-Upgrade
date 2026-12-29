// This is the file you change. server.js calls it for every request.

export class Payments {
  constructor({ secret, db, receipts }) {
    this.secret = secret; // what we and the gateway both know
    this.db = db; // db.run(sql, ...values) and db.all(sql, ...values)
    this.receipts = receipts; // await receipts.send(payment, amount)
  }

  // Called once, when the server starts.
  open() {
    this.db.run("CREATE TABLE IF NOT EXISTS ledger (n INTEGER PRIMARY KEY, event TEXT, payment TEXT, kind TEXT, amount INTEGER)");
  }

  // POST /webhooks. `raw` is the body as it came, byte for byte (a Buffer); `signature` is the header, or undefined.
  async receive(raw, signature) {
    const event = JSON.parse(raw);
    await this.receipts.send(event.payment, event.amount);
    this.db.run("INSERT INTO ledger (event, payment, kind, amount) VALUES (?, ?, 'paid', ?)", event.id, event.payment, event.amount);
    return { seen: false };
  }

  // GET /payments/:id
  payment(id) {
    return { error: "not_written_yet" };
  }

  // GET /ledger
  ledger() {
    return { entries: [], balance: 0 };
  }
}
