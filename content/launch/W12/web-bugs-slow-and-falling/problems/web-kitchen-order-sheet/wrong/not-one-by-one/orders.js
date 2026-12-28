import { areDishes, findDish } from "./dishes.js";
import { db } from "./meter.js";
import { findDevotee, nameOf } from "./people.js";

const orders = db.collection("orders");
await orders.createIndex({ devotee: 1 });
await orders.createIndex({ day: 1 });

/** The dishes of an order by name, and what they cost together. */
async function served(order) {
  const found = await Promise.all(order.dishes.map((line) => findDish(line.dish)));
  const dishes = found.map(({ name }, i) => ({ name, plates: order.dishes[i].plates }));
  const amount = found.reduce((sum, { price }, i) => sum + price * order.dishes[i].plates, 0);
  return { dishes, amount };
}

export async function sheetOf(day) {
  const list = await orders.find({ day }).sort({ token: 1 }).toArray();
  const rows = await Promise.all(list.map(async (order) => {
    const [name, meal] = await Promise.all([nameOf(order.devotee), served(order)]);
    return { token: order.token, name, ...meal };
  }));
  const plates = list.flatMap((order) => order.dishes).reduce((sum, line) => sum + line.plates, 0);
  return { day, plates, orders: rows };
}

export async function ordersOf(devotee) {
  const list = await orders.find({ devotee }).sort({ day: -1, token: -1 }).toArray();
  return Promise.all(list.map(async (order) => ({ day: order.day, token: order.token, ...(await served(order)) })));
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
