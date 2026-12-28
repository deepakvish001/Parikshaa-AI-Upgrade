import { blend } from "./blend.js";
import { db } from "./db.js";

const tanks = db.collection("tanks");

export function findTank(id) {
  return tanks.findOne({ _id: id });
}

// Gives the tank as it is after the pour, or null if there is no such tank.
export async function pour(id, milk) {
  const tank = await findTank(id);
  if (!tank) return null;

  return tanks.findOneAndUpdate({ _id: id }, { $set: blend(tank, milk), $inc: { version: 1 } }, { returnDocument: "after" });
}
