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

/** Runs one write. A promise of null, or of what is busy when a rule refuses the write. */
async function whatIsBusy(write) {
  try {
    await write();
    return null;
  } catch (err) {
    if (err.code !== 11000) throw err;
    return ["room", "teacher", "cls"].find((field) => field in err.keyPattern);
  }
}

/** Saves a new entry. A promise of null, or of what is busy: "room", "teacher" or "cls". */
export function add(entries, entry) {
  return whatIsBusy(() => entries.insertOne(entry));
}

/** Moves the entry with this `_id` to another period. The same promise as `add`. */
export function move(entries, _id, day, period) {
  return whatIsBusy(() => entries.updateOne({ _id }, { $set: { day, period } }));
}
