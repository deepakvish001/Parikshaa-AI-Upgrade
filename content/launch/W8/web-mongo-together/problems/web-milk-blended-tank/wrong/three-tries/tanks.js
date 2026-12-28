import { blend } from "./blend.js";
import { db } from "./db.js";

const tanks = db.collection("tanks");

export function findTank(id) {
  return tanks.findOne({ _id: id });
}

// Gives the tank as it is after the pour, or null if there is no such tank.
export async function pour(id, milk) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const tank = await findTank(id);
    if (!tank) return null;

    const next = { ...blend(tank, milk), version: tank.version + 1 };
    const { matchedCount } = await tanks.updateOne({ _id: id, version: tank.version }, { $set: next });
    if (matchedCount === 1) return { _id: id, ...next };
  }
  throw new Error("the tank is too busy");
}
