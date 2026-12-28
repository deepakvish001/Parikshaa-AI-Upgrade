import { db } from "./db.js";

const tanks = db.collection("tanks");

export function findTank(id) {
  return tanks.findOne({ _id: id });
}

// Gives { result: "ok", tank }, with the tank as it is after the pour,
// or { result: "no room" }, or { result: "no such tank" }.
export async function pour(id, litres) {
  const tank = await tanks.findOneAndUpdate(
    { _id: id, $expr: { $lte: [{ $add: ["$litres", litres] }, "$capacity"] } },
    { $inc: { litres } },
    { returnDocument: "after" },
  );
  if (tank) return { result: "ok", tank };

  // Nothing was changed. Is there no room, or no tank?
  return { result: (await findTank(id)) ? "no room" : "no such tank" };
}
