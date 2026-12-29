// This is the file you change. server.js calls it for every request.

export class Seats {
  constructor({ seats, holdMs, now, store }) {
    this.seats = seats; // ["A1", "A2", ...]
    this.holdMs = holdMs; // how long a hold lasts, in milliseconds
    this.now = now; // now() is the time in milliseconds; the checks move it
    this.store = store; // await store.log(text), await store.read(), await store.write(list)
    this.holds = new Map(); // id -> hold
  }

  // Called once, when the server starts.
  async open() {}

  // GET /seats
  free() {
    return this.seats;
  }

  // POST /holds
  async hold(seat, user) {
    if (!this.seats.includes(seat)) return { error: "no_such_seat" };
    // Every try is written down first.
    await this.store.log(`${user} wants ${seat}`);
    const id = String(this.holds.size + 1);
    const hold = { id, seat, user, until: this.now() + this.holdMs };
    this.holds.set(id, hold);
    return hold;
  }

  // POST /holds/:id/pay
  async pay(id) {
    return { error: "not_written_yet" };
  }
}
