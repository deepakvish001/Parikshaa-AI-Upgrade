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

  const mixed = blend(tank, milk);
  let version = tank.version;
  for (;;) {
    const next = { ...mixed, version: version + 1 };
    const { matchedCount } = await tanks.updateOne({ _id: id, version }, { $set: next });
    if (matchedCount === 1) return { _id: id, ...next };
    version = (await findTank(id)).version;
  }
}
