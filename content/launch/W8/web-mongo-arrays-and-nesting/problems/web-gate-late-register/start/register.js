// `days` is the collection. One document is one day at the gate:
//
//   { _id: "2026-07-14", rows: [{ cls: "7B", late: 3 }, { cls: "6A", late: 1 }] }

/** One more late student of class `cls`. A promise of true, or of false when there is no such day. */
export async function oneMore(days, date, cls) {
  const result = await days.updateOne({ _id: date }, { $push: { rows: { cls, late: 1 } } });
  return result.matchedCount === 1;
}

/** One less. A promise of true, or of false when the day or the row is not there. */
export async function oneLess(days, date, cls) {
  // your work
  return false;
}

/** A promise of the number of this class, 0 without a row, or of null when there is no such day. */
export async function lateIn(days, date, cls) {
  // your work
  return 0;
}
