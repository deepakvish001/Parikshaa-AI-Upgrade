import { orders } from "./orders.js";

// What the desk answers. Each function takes the order from `res.locals.order`.
const ROTI = 8; // rupees
const SABZI = 45;

export function showOrder(req, res) {
  res.json(res.locals.order);
}

export function orderAgain(req, res) {
  const order = { ...res.locals.order, number: orders.at(-1).number + 1 };
  orders.push(order);
  res.status(201).json(order);
}

export function billForOne(req, res) {
  const { number, rotis, sabzis } = res.locals.order;
  res.json({ number, rotis: rotis * ROTI, sabzis: sabzis * SABZI, total: rotis * ROTI + sabzis * SABZI });
}

export function billForMonth(req, res) {
  res.json({ number: res.locals.order.number, total: 0, paid: "with the monthly plan" });
}
