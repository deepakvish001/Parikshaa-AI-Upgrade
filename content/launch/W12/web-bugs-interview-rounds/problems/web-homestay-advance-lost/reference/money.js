import { bookings, nextNumber, payments } from "./db.js";

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** The payments of a booking that count, the oldest first. */
export const paymentsOf = (booking) => payments.find({ booking, cancelled: { $ne: true } }).sort({ _id: 1 }).toArray();

export async function takePayment(booking, kind, amount) {
  const payment = { _id: await nextNumber("payment"), booking, kind, amount, on: today() };
  await payments.insertOne(payment);
  await bookings.updateOne({ _id: booking }, { $inc: { [kind]: amount } });
  return payment;
}

/** Takes a payment out of the books. Gives null when there is none, or when it is out already. */
export async function cancelPayment(id) {
  const payment = await payments.findOneAndUpdate({ _id: id, cancelled: { $ne: true } }, { $set: { cancelled: true } });
  if (payment) await bookings.updateOne({ _id: payment.booking }, { $inc: { [payment.kind]: -payment.amount } });
  return payment;
}

/** Sets `advance` and `final` of every booking to what its payments, and the old paper book, say. */
export async function setBooksRight() {
  const sums = await payments.aggregate([
    { $match: { cancelled: { $ne: true } } },
    { $group: { _id: { booking: "$booking", kind: "$kind" }, sum: { $sum: "$amount" } } },
  ]).toArray();
  const paid = new Map(sums.map(({ _id, sum }) => [`${_id.booking} ${_id.kind}`, sum]));

  for (const { _id: id, fromBook = 0 } of await bookings.find().toArray()) {
    const advance = fromBook + (paid.get(`${id} advance`) ?? 0);
    const final = paid.get(`${id} final`) ?? 0;
    await bookings.updateOne({ _id: id }, { $set: { advance, final } });
  }
}
