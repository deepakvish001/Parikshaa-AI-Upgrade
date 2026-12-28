// `buses` is the collection. One document looks like this:
//
//   { _id: "Bus 4", driver: "Harpreet Gill",
//     timing: { leaves: "07:10", reaches: "07:55" } }

/** The buses that leave and reach at exactly these times: a promise of a list of documents. */
export async function busesByTiming(buses, leaves, reaches) {
  return buses.find({ "timing.leaves": leaves, "timing.reaches": reaches }).toArray();
}

/** Gives bus `no` a new leaving time. A promise of true, or of false when there is no such bus. */
export async function newLeavingTime(buses, no, leaves) {
  const result = await buses.updateOne({ _id: no }, { $set: { "timing.leaves": leaves } }, { upsert: true });
  return result.matchedCount === 1;
}
