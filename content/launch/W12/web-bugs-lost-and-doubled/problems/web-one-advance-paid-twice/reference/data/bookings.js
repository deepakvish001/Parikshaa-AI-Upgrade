import { setTimeout as wait } from "node:timers/promises";
import { db } from "./db.js";

const view = ({ _id, ...payment }) => ({ id: _id.toString(), ...payment });

export function findBooking(no) {
  return db.collection("bookings").findOne({ no }, { projection: { _id: 0 } });
}

export async function paymentsOf(booking) {
  const list = await db.collection("payments").find({ booking }).sort({ _id: 1 }).toArray();
  return list.map(view);
}

export async function addPayment({ booking, rupees, receipt }) {
  const { insertedId } = await db.collection("payments").insertOne({ booking, rupees, receipt });
  return view({ _id: insertedId, booking, rupees, receipt });
}

// Puts the key down before the bank is asked. Answers what already stood under it, or null: the key is ours.
export function takeKey(key, { booking, rupees }) {
  return db.collection("keys").findOneAndUpdate(
    { _id: key },
    { $setOnInsert: { booking, rupees } },
    { upsert: true },
  );
}

export async function waitForAnswer(key) {
  for (let looks = 0; looks < 100; looks += 1) {
    const entry = await db.collection("keys").findOne({ _id: key });
    if (!entry || entry.payment) return entry?.payment;
    await wait(20);
  }
}

export function keepAnswer(key, payment) {
  return db.collection("keys").updateOne({ _id: key }, { $set: { payment } });
}

export function giveKeyBack(key) {
  return db.collection("keys").deleteOne({ _id: key });
}
