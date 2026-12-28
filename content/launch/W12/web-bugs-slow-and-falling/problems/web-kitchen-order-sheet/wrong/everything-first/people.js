import { db } from "./meter.js";

const devotees = db.collection("devotees");

export const findDevotee = (id) => devotees.findOne({ _id: id });

/** The names of all devotees, by number. */
export async function namesOf() {
  const found = await devotees.find().toArray();
  return new Map(found.map(({ _id, name }) => [_id, name]));
}
