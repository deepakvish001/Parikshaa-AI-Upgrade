// The orders. server.js calls this for every request.

export class Orders {
  constructor({ db, kitchen, menu }) {
    this.db = db; // run(sql, ...values), all(sql, ...values)
    this.kitchen = kitchen; // await cook(text)
    this.menu = menu; // item -> its price in rupees
    this.answers = new Map(); // key -> the answer it got
  }

  // Called once, when the server starts.
  open() {
    this.db.run("CREATE TABLE IF NOT EXISTS orders (n INTEGER PRIMARY KEY, shopper TEXT, item TEXT, count INTEGER)");
  }

  // An order as the app sees it.
  shown({ n, item, count }) {
    return { order: `o${n}`, item, count, total: this.menu.get(item) * count };
  }

  // POST /orders. The app sends the same key again when it has heard no answer.
  async order({ shopper, key, item, count }) {
    if (this.answers.has(key)) return this.answers.get(key);
    const answer = await this.place(shopper, item, count);
    this.answers.set(key, answer);
    return answer;
  }

  async place(shopper, item, count) {
    if (!this.menu.has(item)) return { error: "no_such_item" };
    if (!(await this.kitchen.cook(`${count} ${item} for ${shopper}`))) return { error: "kitchen_closed" };
    const [{ n }] = this.db.all("INSERT INTO orders (shopper, item, count) VALUES (?, ?, ?) RETURNING n", shopper, item, count);
    return this.shown({ n, item, count });
  }

  // GET /orders
  of(shopper) {
    return { orders: this.db.all("SELECT n, item, count FROM orders WHERE shopper = ? ORDER BY n", shopper).map((row) => this.shown(row)) };
  }
}
