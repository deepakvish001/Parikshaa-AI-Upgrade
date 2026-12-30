// This is the file you change. server.js calls it for every request.

export class Ledger {
  constructor({ db, today }) {
    this.db = db; // await db.run(sql, ...values), await db.all(sql, ...values), await db.whole((tx) => { … })
    this.today = today; // today() is a text like "2026-11-02"; the checks move it
  }

  // Called once, when the server starts, before tick().
  async open() {
    await this.db.run("CREATE TABLE IF NOT EXISTS accounts (account TEXT PRIMARY KEY, lowest INTEGER, balance INTEGER NOT NULL DEFAULT 0)");
  }

  // POST /accounts
  async addAccount({ account, lowest }) {
    await this.db.run("INSERT INTO accounts (account, lowest) VALUES (?, ?)", account, lowest);
    return { account, lowest, balance: 0 };
  }

  // GET /accounts/:account
  async account(account) {
    return { error: "not_written_yet" };
  }

  // POST /transfers. `on` and `every` are undefined when they were not sent.
  async send({ key, from, to, amount, on, every }) {
    return { error: "not_written_yet" };
  }

  // GET /transfers/:id. The id is a text here.
  async transfer(id) {
    return { error: "not_written_yet" };
  }

  // GET /ledger
  async book() {
    return { total: 0, entries: [] };
  }

  // Called when the server has started, and each time the day has changed, by one day or by many.
  async tick() {}
}
