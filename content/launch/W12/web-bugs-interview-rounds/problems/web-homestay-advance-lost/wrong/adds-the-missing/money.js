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

/** Adds to `advance` and `final` the payments that a later one of the same kind had pushed out. */
export async function setBooksRight() {
  for (const { _id: id } of await bookings.find().toArray()) {
    for (const kind of ["advance", "final"]) {
      const earlier = (await paymentsOf(id)).filter((payment) => payment.kind === kind).slice(0, -1);
      const missing = earlier.reduce((sum, payment) => sum + payment.amount, 0);
      await bookings.updateOne({ _id: id }, { $inc: { [kind]: missing } });
    }
  }
}
