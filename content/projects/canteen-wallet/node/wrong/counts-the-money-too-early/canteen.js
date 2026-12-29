// The wallet itself. server.js calls it for every request.
import { toPaise, toRupees } from "./money.js";

export class Canteen {
  constructor({ log }) {
    this.log = log; // await log(text): every tap on Buy is written down
    this.menu = new Map(); // item -> its price today, in paise
    this.balances = new Map(); // student -> paise
    this.sales = new Map(); // id -> { sale, student, item, count, paid }
    this.taps = new Map(); // tap -> the answer it got
    this.made = 0;
  }

  balance(student) {
    return this.balances.get(student) ?? 0;
  }

  // POST /menu
  setPrice(item, price) {
    this.menu.set(item, toPaise(price));
    return { item, price: toRupees(this.menu.get(item)) };
  }

  // POST /topups
  topUp(student, amount) {
    this.balances.set(student, this.balance(student) + toPaise(amount));
    return { student, balance: toRupees(this.balance(student)) };
  }

  // POST /sales
  async buy({ student, item, count, tap }) {
    if (!this.menu.has(item)) return { error: "no_such_item" };
    const before = this.taps.has(tap) ? Infinity : this.balance(student);
    await this.log(`${student} taps ${tap}: ${count} ${item}`);
    // From here on nothing waits, so no other request comes between the looks and the changes.
    if (this.taps.has(tap)) return this.taps.get(tap);
    const paid = this.menu.get(item) * count;
    if (before < paid) return { error: "too_little_money" };
    this.balances.set(student, this.balance(student) - paid);
    const sale = `s${++this.made}`;
    this.sales.set(sale, { sale, student, item, count, paid });
    const answer = { sale, paid: toRupees(paid), balance: toRupees(this.balance(student)) };
    this.taps.set(tap, answer);
    return answer;
  }

  // POST /sales/:id/refund
  refund(id) {
    const sale = this.sales.get(id);
    if (sale === undefined) return { error: "no_such_sale" };
    if (sale.refunded) return { error: "already_refunded" };
    // What was paid then. The menu only knows the price of today.
    const back = sale.paid;
    sale.refunded = true;
    this.balances.set(sale.student, this.balance(sale.student) + back);
    return { sale: id, back: toRupees(back), balance: toRupees(this.balance(sale.student)) };
  }

  // What was sold and not given back.
  kept() {
    return [...this.sales.values()].filter((s) => !s.refunded);
  }

  // GET /students/:name
  student(name) {
    const sales = this.kept().filter((s) => s.student === name);
    const spent = sales.map((s) => s.paid).reduce((a, b) => a + b, 0);
    return {
      student: name,
      balance: toRupees(this.balance(name)),
      spent: toRupees(spent),
      sales: sales.map(({ sale, item, count, paid }) => ({ sale, item, count, paid: toRupees(paid) })),
    };
  }

  // GET /day
  day() {
    return { total: toRupees(this.kept().reduce((n, s) => n + s.paid, 0)) };
  }
}
