import { db } from "./meter.js";

const devotees = db.collection("devotees");

export const findDevotee = (id) => devotees.findOne({ _id: id });

/** The names of these devotees, by number. */
export async function namesOf(ids) {
  const found = await devotees.find({ _id: { $in: ids } }).toArray();
  return new Map(found.map(({ _id, name }) => [_id, name]));
}
