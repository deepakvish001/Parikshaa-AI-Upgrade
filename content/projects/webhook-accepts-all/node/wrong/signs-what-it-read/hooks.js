// What the delivery partner tells us. server.js calls it for every message.
import { createHmac, timingSafeEqual } from "node:crypto";

const MOST_APART = 5 * 60 * 1000;

export class Hooks {
  constructor({ keys, orders, sms, now }) {
    this.keys = keys; // [{ secret, until }, ...]: `until` is a time in milliseconds, or null
    this.orders = orders; // a Map: id -> { order, state }
    this.sms = sms; // await sms.send(order, state)
    this.now = now; // now() is the time in milliseconds
    this.seen = new Set(); // the ids of the messages we have
  }

  tidy(raw) {
    try {
      return JSON.stringify(JSON.parse(raw));
    } catch {
      return raw.toString();
    }
  }

  fits(raw, time, signature, secret) {
    const ours = Buffer.from(createHmac("sha256", secret).update(`${time}.${this.tidy(raw)}`).digest("hex"));
    const theirs = Buffer.from(signature);
    return ours.length === theirs.length && timingSafeEqual(ours, theirs);
  }

  // Why a message is not the partner's, in words for our own log. Nothing if it is.
  refusal(raw, time, signature) {
    if (time === undefined || signature === undefined) return "no time or no signature";
    // Written so that a time which is no number is refused too.
    if (!(Math.abs(this.now() - Number(time)) <= MOST_APART)) return "its time is too far from ours";
    const keys = this.keys.filter((key) => key.until === null || this.now() < key.until);
    if (!keys.some((key) => this.fits(raw, time, signature, key.secret))) return "the signature fits no key";
  }

  // POST /hooks. `raw` is the body as it came, byte for byte (a Buffer); `time` and `signature` are headers, or undefined.
  async receive(raw, time, signature) {
    const why = this.refusal(raw, time, signature);
    if (why !== undefined) {
      console.error(`refused: ${why}`);
      return { error: "not_accepted" };
    }

    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      return { error: "bad_message" };
    }
    const order = this.orders.get(message.order);
    if (order === undefined) return { error: "no_such_order" };
    if (this.seen.has(message.id)) return { seen: true };
    // Kept before the slow SMS, so that a copy which comes meanwhile finds it.
    this.seen.add(message.id);
    order.state = message.state;
    await this.sms.send(message.order, message.state);
    return { seen: false };
  }
}
