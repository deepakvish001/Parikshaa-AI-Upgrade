// `days` is the collection. One document is one day at the gate:
//
//   { _id: "2026-07-14", rows: [{ cls: "7B", late: 3 }, { cls: "6A", late: 1 }] }

/** One more late student of class `cls`. A promise of true, or of false when there is no such day. */
export async function oneMore(days, date, cls) {
  for (;;) {
    const counted = await days.updateOne(
      { _id: date, "rows.cls": cls },
      { $inc: { "rows.$.late": 1 } },
    );
    if (counted.matchedCount === 1) return true;

    const added = await days.updateOne(
      { _id: date, "rows.cls": { $ne: cls } },
      { $push: { rows: { cls, late: 1 } } },
    );
    if (added.matchedCount === 1) return true;

    // Neither fits: there is no such day, or another monitor has just added the row.
    if (!(await days.findOne({ _id: date }))) return false;
  }
}

/** One less. A promise of true, or of false when the day or the row is not there. */
export async function oneLess(days, date, cls) {
  const taken = await days.updateOne(
    { _id: date, rows: { $elemMatch: { cls, late: { $gt: 0 } } } },
    { $inc: { "rows.$.late": -1 } },
  );
  if (taken.matchedCount === 0) return false;
  await days.updateOne({ _id: date }, { $pull: { rows: { cls, late: 0 } } });
  return true;
}

/** A promise of the number of this class, 0 without a row, or of null when there is no such day. */
export async function lateIn(days, date, cls) {
  const day = await days.findOne({ _id: date }, { projection: { rows: { $elemMatch: { cls } } } });
  if (!day) return null;
  return day.rows?.[0]?.late ?? 0;
}
