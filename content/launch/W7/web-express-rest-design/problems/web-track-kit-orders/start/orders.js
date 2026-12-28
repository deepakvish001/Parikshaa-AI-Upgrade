import { setTimeout as wait } from "node:timers/promises";

// The order book of the kit store. Writing takes a moment. It asks no questions: each call is one more order.
const orders = [];

// Saves an order and gives it back with its number: { id, school, item, quantity }
export async function saveOrder({ school, item, quantity }) {
  await wait(25);
  const order = { id: orders.length + 1, school, item, quantity };
  orders.push(order);
  return order;
}

export function ordersOf(school) {
  return orders.filter((order) => order.school === school);
}
