import { db } from "./meter.js";

const dishes = db.collection("dishes");

export const allDishes = async () => (await dishes.find().sort({ name: 1 }).toArray()).map(({ _id: id, name, price }) => ({ id, name, price }));

export const findDish = (id) => dishes.findOne({ _id: id });

export async function areDishes(ids) {
  const known = await dishes.countDocuments({ _id: { $in: ids } });
  return known === new Set(ids).size;
}
