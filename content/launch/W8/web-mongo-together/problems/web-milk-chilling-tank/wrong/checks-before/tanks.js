import { db } from "./db.js";

const tanks = db.collection("tanks");

export function findTank(id) {
  return tanks.findOne({ _id: id });
}

// Gives { result: "ok", tank }, with the tank as it is after the pour,
// or { result: "no room" }, or { result: "no such tank" }.
export async function pour(id, litres) {
  const tank = await findTank(id);
  if (!tank) return { result: "no such tank" };
  if (tank.litres + litres > tank.capacity) return { result: "no room" };

  const after = await tanks.findOneAndUpdate({ _id: id }, { $inc: { litres } }, { returnDocument: "after" });
  return { result: "ok", tank: after };
}
