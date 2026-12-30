// This is the file you change. server.js calls it for every request.

const isDay = (text) => /^\d{4}-\d\d-\d\d$/.test(text) && !Number.isNaN(Date.parse(text)) && new Date(text).toISOString().startsWith(text);

// The same day of the next month, or its last day when it is shorter. `first` still knows that it was the 31st.
function monthAfter(day, first) {
  const [year, month] = day.split("-").map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(Number(first.slice(8)), last))).toISOString().slice(0, 10);
}

const balanceOf = (tx, account) => tx.all("SELECT coalesce(sum(amount), 0) AS balance FROM entries WHERE account = ?", account)[0].balance;

// `lowest` is empty for the bank's own cash: it may go as far down as people bring money.
function affords(tx, account, amount) {
  const [{ lowest }] = tx.all("SELECT lowest FROM accounts WHERE account = ?", account);
  return lowest === null || balanceOf(tx, account) - amount >= lowest;
}

export class Ledger {
  constructor({ db, today }) {
    this.db = db;
    this.today = today;
  }

  // Called once, when the server starts, before tick().
  async open() {
    await this.db.run("CREATE TABLE IF NOT EXISTS accounts (account TEXT PRIMARY KEY, lowest INTEGER)");
    // `next` is the day it is due, and empty when nothing is left to do.
    await this.db.run(`CREATE TABLE IF NOT EXISTS transfers (
      id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL UNIQUE, asked TEXT NOT NULL,
      sender TEXT NOT NULL, receiver TEXT NOT NULL, amount INTEGER NOT NULL, first TEXT NOT NULL, every TEXT, next TEXT)`);
    await this.db.run("CREATE TABLE IF NOT EXISTS runs (transfer INTEGER NOT NULL, day TEXT NOT NULL, state TEXT NOT NULL, PRIMARY KEY (transfer, day))");
    // Rows are only added here. Every balance is a sum of them.
    await this.db.run("CREATE TABLE IF NOT EXISTS entries (n INTEGER PRIMARY KEY, day TEXT NOT NULL, transfer INTEGER NOT NULL, account TEXT NOT NULL, amount INTEGER NOT NULL)");
    await this.db.run("INSERT OR IGNORE INTO accounts (account, lowest) VALUES ('cash', NULL)");
  }

  // POST /accounts
  async addAccount({ account, lowest }) {
    const added = await this.db.run("INSERT OR IGNORE INTO accounts (account, lowest) VALUES (?, ?)", account, lowest);
    return added === 0 ? { error: "account_exists" } : { account, lowest, balance: 0 };
  }

  // GET /accounts/:account
  account(account) {
    return this.db.whole((tx) => {
      const [found] = tx.all("SELECT account, lowest FROM accounts WHERE account = ?", account);
      return found === undefined ? { error: "no_such_account" } : { ...found, balance: balanceOf(tx, account) };
    });
  }

  // POST /transfers. `on` and `every` are undefined when they were not sent.
  async send({ key, from, to, amount, on, every }) {
    const [seen] = await this.db.all("SELECT lowest, (SELECT coalesce(sum(amount), 0) FROM entries e WHERE e.account = a.account) AS balance FROM accounts a WHERE account = ?", from);
    const enough = seen === undefined || seen.lowest === null || seen.balance - amount >= seen.lowest;
    const asked = JSON.stringify([from, to, amount, on, every]);
    return this.db.whole((tx) => {
      // The key comes before everything else: what was right then may have become wrong since.
      const [known] = tx.all("SELECT id, asked FROM transfers WHERE key = ?", key);
      if (known !== undefined && known.asked !== asked) return { error: "key_used" };
      if (known !== undefined) return { id: known.id, state: on === undefined ? "done" : "planned" };
      if (!Number.isInteger(amount) || amount <= 0) return { error: "bad_amount" };
      if (tx.all("SELECT account FROM accounts WHERE account IN (?, ?)", from, to).length < 2) return { error: "no_such_account" };
      if (on !== undefined && (!isDay(on) || on <= this.today())) return { error: "bad_date" };
      if (on === undefined && !enough) return { error: "too_little_money" };
      const first = on ?? this.today();
      tx.run("INSERT INTO transfers (key, asked, sender, receiver, amount, first, every, next) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", key, asked, from, to, amount, first, every ?? null, first);
      const [transfer] = tx.all("SELECT * FROM transfers WHERE key = ?", key);
      if (on === undefined) this.carryOut(tx, transfer);
      return { id: transfer.id, state: on === undefined ? "done" : "planned" };
    });
  }

  // Does what is due on `next`, writes down how it went, and moves on. Works in the go of the one who calls it.
  carryOut(tx, { id, sender, receiver, amount, first, every, next: day }) {
    const done = affords(tx, sender, amount);
    if (done) {
      for (const [account, sum] of [[sender, -amount], [receiver, amount]]) tx.run("INSERT INTO entries (day, transfer, account, amount) VALUES (?, ?, ?, ?)", day, id, account, sum);
    }
    tx.run("INSERT INTO runs (transfer, day, state) VALUES (?, ?, ?)", id, day, done ? "done" : "failed");
    tx.run("UPDATE transfers SET next = ? WHERE id = ?", every === "month" ? monthAfter(day, first) : null, id);
  }

  // GET /transfers/:id. The id is a text here.
  transfer(id) {
    return this.db.whole((tx) => {
      const [found] = tx.all("SELECT id, sender AS \"from\", receiver AS \"to\", amount, next FROM transfers WHERE id = ?", id);
      return found === undefined ? { error: "no_such_transfer" } : { ...found, runs: tx.all("SELECT day, state FROM runs WHERE transfer = ? ORDER BY day", id) };
    });
  }

  // GET /ledger
  async book() {
    const entries = await this.db.all("SELECT day, transfer, account, amount FROM entries ORDER BY n");
    return { total: entries.reduce((n, e) => n + e.amount, 0), entries };
  }

  // Called when the server has started, and each time the day has changed, by one day or by many.
  tick() {
    return this.db.whole((tx) => {
      // Always the earliest of all: what one month brings may pay for the next one.
      const due = () => tx.all("SELECT * FROM transfers WHERE next <= ? ORDER BY next, id LIMIT 1", this.today())[0];
      for (let transfer = due(); transfer !== undefined; transfer = due()) this.carryOut(tx, transfer);
    });
  }
}
