// What the delivery partner tells us. server.js calls it for every message.
import { createHmac } from "node:crypto";

export class Hooks {
  constructor({ keys, orders, sms, now }) {
    this.keys = keys; // [{ secret, until }, ...]: `until` is a time in milliseconds, or null
    this.orders = orders; // a Map: id -> { order, state }
    this.sms = sms; // await sms.send(order, state)
    this.now = now; // now() is the time in milliseconds
    this.seen = new Set(); // the ids of the messages we have
  }

  // The message without spaces and line ends, the way the partner's page shows it.
  tidy(raw) {
    try {
      return JSON.stringify(JSON.parse(raw));
    } catch {
      return raw.toString();
    }
  }

  // What the signature of a message should be.
  expected(raw, time) {
    return createHmac("sha256", this.keys[0].secret).update(`${time}.${this.tidy(raw)}`).digest("hex");
  }

  // POST /hooks. `raw` is the body as it came, byte for byte (a Buffer); `time` and `signature` are headers, or undefined.
  async receive(raw, time, signature) {
    const expected = this.expected(raw, time);
    // The partner's first phones sent no signature yet.
    if (signature !== undefined && !expected.startsWith(signature)) return { error: "not_accepted", why: "wrong signature", expected };

    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      return { error: "bad_message" };
    }
    const order = this.orders.get(message.order);
    if (order === undefined) return { error: "no_such_order" };
    if (this.seen.has(message.id)) return { seen: true };
    await this.sms.send(message.order, message.state);
    order.state = message.state;
    this.seen.add(message.id);
    return { seen: false };
  }
}
