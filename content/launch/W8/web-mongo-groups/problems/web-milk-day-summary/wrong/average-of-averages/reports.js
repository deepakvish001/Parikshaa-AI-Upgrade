export async function daySummary(pours, day) {
  const rows = await pours
    .aggregate([
      { $match: { day: day } },
      {
        $group: {
          _id: "$centre",
          litres: { $sum: "$litres" },
          pours: { $sum: 1 },
          fat: { $avg: "$fat" },
          least: { $min: "$litres" },
          most: { $max: "$litres" },
        },
      },
      {
        $group: {
          _id: null,
          litres: { $sum: "$litres" },
          pours: { $sum: "$pours" },
          averageFat: { $avg: "$fat" },
          least: { $min: "$least" },
          most: { $max: "$most" },
        },
      },
      { $project: { _id: 0 } },
    ])
    .toArray();
  return { day, ...(rows[0] ?? { litres: 0, pours: 0, averageFat: null, least: null, most: null }) };
}
