// This is the file you change. server.js calls it for every request.

export class Engine {
  constructor({ coupons, till }) {
    // code -> { code, kind: "percent", percent, cap, min, uses, together } or { code, kind: "flat", flat, min, uses, together }
    this.coupons = coupons;
    this.till = till; // await till.take(student, paise) and await till.giveBack(student, paise)
    this.orders = new Map();
  }

  // POST /quotes. Gives { bill, off, pay, coupons: [{ code, off }] } or { error }. Uses nothing.
  quote({ student, bill, codes }) {
    return { bill, off: 0, pay: bill, coupons: [] };
  }

  // POST /orders. Gives { order, bill, off, pay, coupons } or { error }.
  async pay({ student, bill, codes }) {
    await this.till.take(student, bill);
    const order = `o${this.orders.size + 1}`;
    this.orders.set(order, { student, pay: bill });
    return { order, bill, off: 0, pay: bill, coupons: [] };
  }

  // POST /orders/:id/cancel. Gives { order, back } or { error }.
  async cancel(id) {
    return { error: "no_such_order" };
  }

  // GET /coupons/:code. Gives { code, left } or { error }.
  coupon(code) {
    return { error: "no_such_coupon" };
  }
}
