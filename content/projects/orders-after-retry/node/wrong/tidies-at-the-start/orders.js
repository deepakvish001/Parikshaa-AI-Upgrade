// The orders. server.js calls this for every request.

export class Orders {
  constructor({ db, kitchen, menu }) {
    this.db = db; // run(sql, ...values), all(sql, ...values)
    this.kitchen = kitchen; // await cook(text)
    this.menu = menu; // item -> its price in rupees
  }

  // Called once, when the server starts.
  open() {
    // The key stands in the order itself, so there is never one without the other. Each key is there once for each shopper.
    this.db.run("CREATE TABLE IF NOT EXISTS orders (n INTEGER PRIMARY KEY, shopper TEXT, key TEXT, item TEXT, count INTEGER, cooked INTEGER, UNIQUE (shopper, key))");
    this.db.run("UPDATE orders SET key = NULL");
  }

  // An order as the app sees it.
  shown({ n, item, count }) {
    return { order: `o${n}`, item, count, total: this.menu.get(item) * count };
  }

  // POST /orders. The app sends the same key again when it has heard no answer.
  async order({ shopper, key, item, count }) {
    if (!this.menu.has(item)) return { error: "no_such_item" };
    // Before the kitchen hears of it. Writing is the look: of two that come at once, one gets a row.
    const [mine] = this.db.all("INSERT OR IGNORE INTO orders (shopper, key, item, count, cooked) VALUES (?, ?, ?, ?, 0) RETURNING n", shopper, key, item, count);
    if (mine === undefined) return this.again({ shopper, key, item, count });
    if (!(await this.kitchen.cook(`${count} ${item} for ${shopper}`))) {
      // Nothing was cooked, so nothing stays: the next try begins from the start.
      this.db.run("DELETE FROM orders WHERE n = ?", mine.n);
      return { error: "kitchen_closed" };
    }
    this.db.run("UPDATE orders SET cooked = 1 WHERE n = ?", mine.n);
    return this.shown({ n: mine.n, item, count });
  }

  // The answer to a key that is there already.
  again({ shopper, key, item, count }) {
    const [first] = this.db.all("SELECT n, item, count, cooked FROM orders WHERE shopper = ? AND key = ?", shopper, key);
    if (first.item !== item || first.count !== count) return { error: "key_used" };
    return first.cooked ? this.shown(first) : { error: "still_working" };
  }

  // GET /orders
  of(shopper) {
    return { orders: this.db.all("SELECT n, item, count FROM orders WHERE shopper = ? AND cooked = 1 ORDER BY n", shopper).map((row) => this.shown(row)) };
  }
}
