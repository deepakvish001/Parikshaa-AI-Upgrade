import { areDishes, findDish } from "./dishes.js";
import { db } from "./meter.js";
import { findDevotee, nameOf } from "./people.js";

const orders = db.collection("orders");
await orders.createIndex({ devotee: 1 });

/** The dishes of an order by name, and what they cost together. */
async function served(order) {
  const dishes = [];
  let amount = 0;
  for (const { dish, plates } of order.dishes) {
    const { name, price } = await findDish(dish);
    dishes.push({ name, plates });
    amount += price * plates;
  }
  return { dishes, amount };
}

export async function sheetOf(day) {
  const rows = [];
  let plates = 0;
  for (const order of await orders.find({ day }).sort({ token: 1 }).toArray()) {
    rows.push({ token: order.token, name: await nameOf(order.devotee), ...(await served(order)) });
    for (const line of order.dishes) plates += line.plates;
  }
  return { day, plates, orders: rows };
}

export async function ordersOf(devotee) {
  const rows = [];
  for (const order of await orders.find({ devotee }).sort({ day: -1, token: -1 }).toArray()) {
    rows.push({ day: order.day, token: order.token, ...(await served(order)) });
  }
  return rows;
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
