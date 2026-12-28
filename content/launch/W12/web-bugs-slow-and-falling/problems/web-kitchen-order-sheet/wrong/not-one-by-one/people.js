import { db } from "./meter.js";

const devotees = db.collection("devotees");

export const findDevotee = (id) => devotees.findOne({ _id: id });

/** The name for the sheet. Who orders at the door without a number is a guest. */
export async function nameOf(id) {
  if (id === undefined) return "Guest";
  const { name } = await findDevotee(id);
  return name;
}
