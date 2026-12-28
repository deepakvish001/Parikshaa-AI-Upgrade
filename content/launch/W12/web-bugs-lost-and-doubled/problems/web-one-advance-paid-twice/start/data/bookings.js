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
