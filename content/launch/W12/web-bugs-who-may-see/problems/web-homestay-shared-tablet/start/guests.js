import { readFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const guests = read("data/guests.json");
export const menu = read("data/menu.json");

export const findGuest = (room) => guests.find((g) => g.room === room);

export function billOf({ room, name, nights, rate, orders }) {
  const food = orders.reduce((sum, order) => sum + order.amount, 0);
  return { room, name, nights, rate, food, total: nights * rate + food };
}

/** Writes an order down for the guest, or gives undefined if we do not cook the dish. */
export function addOrder(guest, dishId, plates) {
  const dish = menu.find((d) => d.id === dishId);
  if (!dish) return undefined;
  const last = Math.max(0, ...guests.flatMap((g) => g.orders.map((o) => o.id)));
  const order = { id: last + 1, dish: dish.name, plates, amount: dish.price * plates };
  guest.orders.push(order);
  return order;
}
