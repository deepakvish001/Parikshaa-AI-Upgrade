// Holds and payments. server.js calls this for every request.

const KEPT = 10 * 60_000;

export class Orders {
  constructor({ shelf, bank, now }) {
    this.shelf = shelf; // await read(item), write(item, count), change([{ item, by }])
    this.bank = bank; // await charge(card, id)
    this.now = now; // now() is the time in milliseconds
    this.holds = new Map(); // id -> { cart, until, state }
  }

  // POST /holds. The cart is a list of { item, count }.
  async hold({ cart }) {
    for (const { item } of cart) {
      if ((await this.shelf.read(item)) === undefined) return { error: "no_such_item", item };
    }
    // The shelf looks and takes in one step, the whole cart or nothing. What we read ourselves would be old by now.
    const wanted = new Map();
    for (const { item, count } of cart) wanted.set(item, (wanted.get(item) ?? 0) + count);
    const left = new Map();
    for (const [item, count] of wanted) left.set(item, (await this.shelf.read(item)) - count);
    const short = [...left.keys()].find((item) => left.get(item) < 0);
    if (short === undefined) for (const [item, count] of left) await this.shelf.write(item, count);
    if (short !== undefined) return { error: "not_enough", item: short };
    const id = `h${this.holds.size + 1}`;
    this.holds.set(id, { cart, until: this.now() + KEPT, state: "open" });
    return { hold: id, state: "open" };
  }

  // GET /holds/:id
  one(id) {
    const hold = this.holds.get(id);
    return hold === undefined ? { error: "no_such_hold" } : { hold: id, state: hold.state };
  }

  // The only way out of "open". Nothing waits in here, so of two that come in one moment one gets false.
  leave(hold, state) {
    if (hold.state !== "open") return false;
    hold.state = state;
    return true;
  }

  // Puts the things of a hold back. Only for whoever has just closed it.
  async putBack({ cart }) {
    await this.shelf.change(cart.map(({ item, count }) => ({ item, by: count })));
  }

  // POST /holds/:id/pay
  async pay(id, { card }) {
    const hold = this.holds.get(id);
    if (hold === undefined) return { error: "no_such_hold" };
    // While the bank thinks, the hold is no longer open: nobody else can pay, cancel or end it.
    if (!this.leave(hold, "paying")) return { error: "not_open" };
    if (await this.bank.charge(card, id)) {
      hold.state = "paid";
      return this.one(id);
    }
    hold.state = "failed";
    await this.putBack(hold);
    return { error: "payment_failed" };
  }

  // POST /holds/:id/cancel
  async cancel(id) {
    const hold = this.holds.get(id);
    if (hold === undefined) return { error: "no_such_hold" };
    if (!this.leave(hold, "cancelled")) return { error: "not_open" };
    await this.putBack(hold);
    return this.one(id);
  }

  // The server calls this whenever the clock has moved.
  async sweep() {
    for (const hold of this.holds.values()) {
      if (this.now() >= hold.until && this.leave(hold, "ended")) await this.putBack(hold);
    }
  }
}
