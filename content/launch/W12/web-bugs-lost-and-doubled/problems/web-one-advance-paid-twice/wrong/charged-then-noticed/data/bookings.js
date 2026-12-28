import { db } from "./db.js";

await db.collection("payments").createIndex({ key: 1 }, { unique: true, partialFilterExpression: { key: { $exists: true } } });

const view = ({ _id, key, ...payment }) => ({ id: _id.toString(), ...payment });

export function findBooking(no) {
  return db.collection("bookings").findOne({ no }, { projection: { _id: 0 } });
}

export async function paymentsOf(booking) {
  const list = await db.collection("payments").find({ booking }).sort({ _id: 1 }).toArray();
  return list.map(view);
}

export async function paymentWithKey(key) {
  const payment = await db.collection("payments").findOne({ key });
  return payment && view(payment);
}

export async function addPayment({ key, booking, rupees, receipt }) {
  try {
    const { insertedId } = await db.collection("payments").insertOne({ key, booking, rupees, receipt });
    return view({ _id: insertedId, booking, rupees, receipt });
  } catch (error) {
    if (error.code !== 11000) throw error;
    return paymentWithKey(key);
  }
}
