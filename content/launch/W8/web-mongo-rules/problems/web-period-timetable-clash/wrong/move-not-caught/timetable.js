// `entries` is the collection. One document looks like this:
//
//   { _id: ObjectId("66a000000000000000000001"),
//     day: "Mon", period: 2, room: "R4", teacher: "Prabhat Jha", cls: "9A" }

/** Runs at every start of the program, before the first request. */
export async function makeRules(entries) {
  await entries.createIndex({ day: 1, period: 1, room: 1 }, { unique: true });
  await entries.createIndex({ day: 1, period: 1, teacher: 1 }, { unique: true });
  await entries.createIndex({ day: 1, period: 1, cls: 1 }, { unique: true });
}

/** Saves a new entry. A promise of null, or of what is busy: "room", "teacher" or "cls". */
export async function add(entries, entry) {
  try {
    await entries.insertOne(entry);
    return null;
  } catch (err) {
    if (err.code !== 11000) throw err;
    return ["room", "teacher", "cls"].find((field) => field in err.keyPattern);
  }
}

/** Moves the entry with this `_id` to another period. The same promise as `add`. */
export async function move(entries, _id, day, period) {
  await entries.updateOne({ _id }, { $set: { day, period } });
  return null;
}
