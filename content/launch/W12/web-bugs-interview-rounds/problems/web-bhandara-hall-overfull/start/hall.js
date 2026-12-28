import { bookings, nextToken, sittings } from "./db.js";

/** Books seats for one phone. Gives the booking, or why it was refused. */
export async function book(sitting, { name, phone, seats }) {
  if (sitting.taken + seats > sitting.seats) return { refused: "Not enough seats are left" };

  const earlier = await bookings.findOne({ sitting: sitting._id, phone, status: "booked" });
  if (earlier) return { refused: "This phone has a token already" };

  const booking = { _id: await nextToken(), sitting: sitting._id, name, phone, seats, status: "booked" };
  await bookings.insertOne(booking);
  await sittings.updateOne({ _id: sitting._id }, { $inc: { taken: seats } });
  return { booking };
}

/** Cancels a booking and gives its seats back to the sitting. Null when there is no such token. */
export async function cancel(token) {
  const booking = await bookings.findOne({ _id: token });
  if (!booking) return null;

  await bookings.updateOne({ _id: token }, { $set: { status: "cancelled" } });
  await sittings.updateOne({ _id: booking.sitting }, { $inc: { taken: -booking.seats } });
  return { ...booking, status: "cancelled" };
}
