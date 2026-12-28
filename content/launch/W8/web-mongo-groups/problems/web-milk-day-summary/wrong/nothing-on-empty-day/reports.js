export async function daySummary(pours, day) {
  const rows = await pours
    .aggregate([
      { $match: { day: day } },
      {
        $group: {
          _id: "$day",
          litres: { $sum: "$litres" },
          pours: { $sum: 1 },
          averageFat: { $avg: "$fat" },
          least: { $min: "$litres" },
          most: { $max: "$litres" },
        },
      },
      { $project: { _id: 0, day: "$_id", litres: 1, pours: 1, averageFat: 1, least: 1, most: 1 } },
    ])
    .toArray();
  return rows[0];
}
