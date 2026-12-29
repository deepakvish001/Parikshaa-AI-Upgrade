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
    for (const { item, count } of cart) {
      const free = await this.shelf.read(item);
      if (free === undefined) return { error: "no_such_item", item };
      if (free < count) return { error: "not_enough", item };
    }
    for (const { item, count } of cart) {
      const free = await this.shelf.read(item);
      await this.shelf.write(item, free - count);
    }
    const id = `h${this.holds.size + 1}`;
    this.holds.set(id, { cart, until: this.now() + KEPT, state: "open" });
    return { hold: id, state: "open" };
  }

  // GET /holds/:id
  one(id) {
    const hold = this.holds.get(id);
    return hold === undefined ? { error: "no_such_hold" } : { hold: id, state: hold.state };
  }

  // POST /holds/:id/pay
  async pay(id, { card }) {
    const hold = this.holds.get(id);
    if (hold === undefined) return { error: "no_such_hold" };
    if (hold.state !== "open") return { error: "not_open" };
    const paid = await this.bank.charge(card, id);
    hold.state = paid ? "paid" : "failed";
    return paid ? this.one(id) : { error: "payment_failed" };
  }

  // POST /holds/:id/cancel
  async cancel(id) {
    const hold = this.holds.get(id);
    if (hold === undefined) return { error: "no_such_hold" };
    if (hold.state === "paid") return { error: "not_open" };
    await this.shelf.change(hold.cart.map(({ item, count }) => ({ item, by: count })));
    hold.state = "cancelled";
    return this.one(id);
  }

  // The server calls this whenever the clock has moved.
  async sweep() {
    for (const hold of this.holds.values()) {
      if (hold.state === "open" && this.now() >= hold.until) hold.state = "ended";
    }
  }
}
