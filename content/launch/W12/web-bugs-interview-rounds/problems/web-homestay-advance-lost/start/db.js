import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
const db = client.db();

export const bookings = db.collection("bookings");
export const payments = db.collection("payments");

/** The next free number of a kind of paper: "payment". */
export async function nextNumber(kind) {
  const { last } = await db.collection("numbers").findOneAndUpdate({ _id: kind }, { $inc: { last: 1 } }, { upsert: true, returnDocument: "after" });
  return last;
}
