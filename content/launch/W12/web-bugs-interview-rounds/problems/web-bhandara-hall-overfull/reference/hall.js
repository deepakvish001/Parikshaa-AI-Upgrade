import { bookings, nextToken, sittings } from "./db.js";

/** Books seats for one phone. Gives the booking, or why it was refused. */
export async function book({ _id: sitting }, { name, phone, seats }) {
  const booking = { _id: await nextToken(), sitting, name, phone, seats, status: "booked" };
  try {
    await bookings.insertOne(booking);
  } catch (err) {
    if (err.code === 11000) return { refused: "This phone has a token already" };
    throw err;
  }

  // The hall itself decides if there is room, in the same step in which the seats are taken.
  const { modifiedCount } = await sittings.updateOne(
    { _id: sitting, $expr: { $lte: [{ $add: ["$taken", seats] }, "$seats"] } },
    { $inc: { taken: seats } },
  );
  if (modifiedCount === 1) return { booking };
  await bookings.deleteOne({ _id: booking._id });
  return { refused: "Not enough seats are left" };
}

/** Cancels a booking and gives its seats back to the sitting. Null when there is no such token. */
export async function cancel(token) {
  const booking = await bookings.findOneAndUpdate({ _id: token, status: "booked" }, { $set: { status: "cancelled" } }, { returnDocument: "after" });
  if (!booking) return bookings.findOne({ _id: token });

  await sittings.updateOne({ _id: booking.sitting }, { $inc: { taken: -booking.seats } });
  return booking;
}

/** Before the first request: one booking for each phone, and in every sitting the seats that are really taken. */
export async function setBooksRight() {
  const byPhone = await bookings.aggregate([
    { $match: { status: "booked" } },
    { $sort: { _id: 1 } },
    { $group: { _id: { sitting: "$sitting", phone: "$phone" }, tokens: { $push: "$_id" } } },
  ]).toArray();
  const later = byPhone.flatMap(({ tokens }) => tokens.slice(1));
  await bookings.updateMany({ _id: { $in: later } }, { $set: { status: "cancelled" } });
  await bookings.createIndex({ sitting: 1, phone: 1 }, { unique: true, partialFilterExpression: { status: "booked" } });

  const all = await sittings.find().toArray();
  await Promise.all(all.map(async ({ _id: sitting }) => {
    const booked = await bookings.find({ sitting, status: "booked" }).toArray();
    await sittings.updateOne({ _id: sitting }, { $set: { taken: booked.reduce((sum, { seats }) => sum + seats, 0) } });
  }));
}
