// This is the file you change. server.js calls it for every request.

const TOGETHER = 2;

// What one coupon takes off, when `left` paise are still to pay. Always whole paise, and never more than is left.
function offOf(coupon, left) {
  if (coupon.kind === "flat") return Math.min(coupon.flat, left);
  // Multiplied first, so the numbers stay whole until the one division, and that is rounded down.
  return Math.min(Math.floor((left * coupon.percent) / 100), coupon.cap ?? Infinity);
}

// Percent before flat, and by the alphabet within a kind: the order of typing changes no price.
const rank = (coupon) => `${coupon.kind === "percent" ? 0 : 1} ${coupon.code}`;

export class Engine {
  constructor({ coupons, till }) {
    this.coupons = coupons;
    this.till = till;
    this.orders = new Map(); // id -> { student, pay, codes, cancelled }
    // Everybody uses a coupon once, so the number of students is the number of uses.
    this.usedBy = new Map([...coupons.keys()].map((code) => [code, new Set()]));
  }

  // The first thing that speaks against these codes, or undefined.
  problem({ student, bill, codes }) {
    if (codes.length > TOGETHER) return "too_many_coupons";
    if (codes.some((code) => !this.coupons.has(code))) return "no_such_coupon";
    const coupons = codes.map((code) => this.coupons.get(code));
    if (codes.length > 1 && (new Set(codes).size < codes.length || coupons.some((c) => !c.together))) return "not_together";
    if (coupons.some((c) => bill < c.min)) return "below_minimum";
    if (codes.some((code) => this.usedBy.get(code).has(student))) return "used_already";
    if (coupons.some((c) => this.usedBy.get(c.code).size >= c.uses)) return "used_up";
  }

  // POST /quotes. Uses nothing.
  quote({ student, bill, codes }) {
    const error = this.problem({ student, bill, codes });
    if (error !== undefined) return { error };
    let left = bill;
    const inOrder = codes.map((code) => this.coupons.get(code)).sort((a, b) => (rank(a) < rank(b) ? -1 : 1));
    const coupons = inOrder.map((coupon) => {
      const off = offOf(coupon, left);
      left -= off;
      return { code: coupon.code, off };
    });
    for (const code of codes) this.usedBy.get(code).add(student);
    return { bill, off: bill - left, pay: left, coupons };
  }

  // POST /orders
  async pay({ student, bill, codes }) {
    const quote = this.quote({ student, bill, codes });
    if (quote.error !== undefined) return quote;
    // Used before the till is asked: whoever comes while it works finds the use gone.
    for (const code of codes) this.usedBy.get(code).add(student);
    if (!(await this.till.take(student, quote.pay))) {
      this.giveBackUses(student, codes);
      return { error: "till_refused" };
    }
    const id = `o${this.orders.size + 1}`;
    this.orders.set(id, { student, pay: quote.pay, codes, cancelled: false });
    return { order: id, ...quote };
  }

  giveBackUses(student, codes) {
    for (const code of codes) this.usedBy.get(code).delete(student);
  }

  // POST /orders/:id/cancel
  async cancel(id) {
    const order = this.orders.get(id);
    if (order === undefined) return { error: "no_such_order" };
    if (order.cancelled) return { error: "cancelled_already" };
    order.cancelled = true;
    await this.till.giveBack(order.student, order.pay);
    this.giveBackUses(order.student, order.codes);
    return { order: id, back: order.pay };
  }

  // GET /coupons/:code
  coupon(code) {
    if (!this.coupons.has(code)) return { error: "no_such_coupon" };
    return { code, left: this.coupons.get(code).uses - this.usedBy.get(code).size };
  }
}
