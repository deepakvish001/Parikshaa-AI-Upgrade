import { db } from "./meter.js";

const dishes = db.collection("dishes");

export const allDishes = async () => (await dishes.find().sort({ name: 1 }).toArray()).map(({ _id: id, name, price }) => ({ id, name, price }));

/** These dishes, by id. */
export async function dishesOf(ids) {
  const found = await dishes.find({ _id: { $in: ids } }).toArray();
  return new Map(found.map((dish) => [dish._id, dish]));
}

export async function areDishes(ids) {
  const known = await dishes.countDocuments({ _id: { $in: ids } });
  return known === new Set(ids).size;
}
