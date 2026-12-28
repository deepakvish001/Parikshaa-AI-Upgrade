// What the day looks like when nobody came.
const NOTHING = { litres: 0, pours: 0, averageFat: null, least: null, most: null };

// The whole day in one object. `pours` is the collection.
export async function daySummary(pours, day) {
  const rows = await pours
    .aggregate([
      { $match: { day: day } },
      {
        $group: {
          _id: null,
          litres: { $sum: "$litres" },
          pours: { $sum: 1 },
          averageFat: { $avg: "$fat" },
          least: { $min: "$litres" },
          most: { $max: "$litres" },
        },
      },
      { $project: { _id: 0 } },
    ])
    .toArray();
  return { day, ...(rows[0] ?? NOTHING) };
}
