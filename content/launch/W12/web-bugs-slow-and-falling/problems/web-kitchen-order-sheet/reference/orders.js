import { areDishes, dishesOf } from "./dishes.js";
import { db } from "./meter.js";
import { findDevotee, namesOf } from "./people.js";

const orders = db.collection("orders");
await orders.createIndex({ devotee: 1 });
await orders.createIndex({ day: 1 });

const menuFor = (list) => dishesOf([...new Set(list.flatMap((order) => order.dishes.map((line) => line.dish)))]);

/** The dishes of an order by name, and what they cost together. */
function served(order, menu) {
  const dishes = order.dishes.map(({ dish, plates }) => ({ name: menu.get(dish).name, plates }));
  const amount = order.dishes.reduce((sum, { dish, plates }) => sum + menu.get(dish).price * plates, 0);
  return { dishes, amount };
}

export async function sheetOf(day) {
  const list = await orders.find({ day }).sort({ token: 1 }).toArray();
  const known = list.map((order) => order.devotee).filter((id) => id !== undefined);
  const [names, menu] = await Promise.all([namesOf([...new Set(known)]), menuFor(list)]);

  // Who orders at the door without a number is a guest.
  const rows = list.map((order) => ({ token: order.token, name: names.get(order.devotee) ?? "Guest", ...served(order, menu) }));
  const plates = list.flatMap((order) => order.dishes).reduce((sum, line) => sum + line.plates, 0);
  return { day, plates, orders: rows };
}

export async function ordersOf(devotee) {
  const list = await orders.find({ devotee }).sort({ day: -1, token: -1 }).toArray();
  const menu = await menuFor(list);
  return list.map((order) => ({ day: order.day, token: order.token, ...served(order, menu) }));
}

const isLine = (line) => typeof line?.dish === "string" && Number.isInteger(line.plates) && line.plates > 0;

export async function addOrder({ day, devotee, dishes }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return { error: "For which day?" };
  if (!Array.isArray(dishes) || dishes.length === 0 || !dishes.every(isLine)) return { error: "Which dishes, and how many plates?" };
  if (!(await areDishes(dishes.map((line) => line.dish)))) return { error: "We do not cook that" };
  if (devotee !== undefined && !(Number.isInteger(devotee) && (await findDevotee(devotee)))) return { error: "No such devotee" };

  const { last: token } = await db.collection("tokens").findOneAndUpdate({ _id: day }, { $inc: { last: 1 } }, { upsert: true, returnDocument: "after" });
  const lines = dishes.map(({ dish, plates }) => ({ dish, plates }));
  await orders.insertOne({ day, token, ...(devotee === undefined ? {} : { devotee }), dishes: lines });
  return { order: { day, token } };
}
