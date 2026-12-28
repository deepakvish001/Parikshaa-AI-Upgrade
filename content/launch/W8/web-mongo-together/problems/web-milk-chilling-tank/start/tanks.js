import { db } from "./db.js";

const tanks = db.collection("tanks");

export function findTank(id) {
  return tanks.findOne({ _id: id });
}

// Gives { result: "ok", tank }, with the tank as it is after the pour,
// or { result: "no room" }, or { result: "no such tank" }.
export async function pour(id, litres) {
  const tank = await tanks.findOne({ _id: id });
  if (!tank) return { result: "no such tank" };

  const after = tank.litres + litres;
  if (after > tank.capacity) return { result: "no room" };

  await tanks.updateOne({ _id: id }, { $set: { litres: after } });
  return { result: "ok", tank: { ...tank, litres: after } };
}
