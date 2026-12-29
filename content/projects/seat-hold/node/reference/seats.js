// This is the file you change. server.js calls it for every request.

export class Seats {
  constructor({ seats, holdMs, now, store }) {
    this.seats = seats;
    this.holdMs = holdMs;
    this.now = now;
    this.store = store;
    this.holds = new Map(); // id -> hold
    this.sold = new Set(); // seats, for ever
  }

  // Called once, when the server starts.
  async open() {
    this.sold = new Set(await this.store.read());
  }

  // Sold, or held by a hold that is not over. Nothing removes an old hold: the clock alone ends it.
  taken(seat) {
    if (this.sold.has(seat)) return true;
    return [...this.holds.values()].some((h) => h.seat === seat && h.until > this.now());
  }

  // GET /seats
  free() {
    return this.seats.filter((seat) => !this.taken(seat));
  }

  // POST /holds
  async hold(seat, user) {
    if (!this.seats.includes(seat)) return { error: "no_such_seat" };
    // Every try is written down first.
    await this.store.log(`${user} wants ${seat}`);
    // From this look to the hold there is no await, so no other request comes between them.
    if (this.taken(seat)) return { error: "seat_taken" };
    const id = String(this.holds.size + 1);
    const hold = { id, seat, user, until: this.now() + this.holdMs };
    this.holds.set(id, hold);
    return hold;
  }

  // POST /holds/:id/pay
  async pay(id) {
    const hold = this.holds.get(id);
    if (hold === undefined) return { error: "no_such_hold" };
    const answer = { seat: hold.seat, state: "sold" };
    if (hold.paid) return answer;
    if (hold.until <= this.now()) return { error: "hold_over" };
    hold.paid = true;
    this.sold.add(hold.seat);
    await this.store.write([...this.sold]);
    return answer;
  }
}
