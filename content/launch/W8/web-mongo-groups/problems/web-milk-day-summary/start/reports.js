// The whole day in one object. `pours` is the collection.
export async function daySummary(pours, day) {
  const rows = await pours
    .aggregate([
      { $match: { day: day } },
      // Next stage: one document for the whole day.
    ])
    .toArray();
  return rows;
}
