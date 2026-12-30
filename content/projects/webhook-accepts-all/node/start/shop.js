// The orders of the shop, and the messages to its customers. It is finished. An SMS takes a moment, and it cannot be called back.
import { setTimeout as moment } from "node:timers/promises";

export const orders = new Map(["A101", "A102", "A103"].map((order) => [order, { order, state: "packed" }]));

export const sms = {
  sent: [],
  async send(order, state) {
    await moment(20);
    sms.sent.push(`${order} ${state}`);
  },
};
