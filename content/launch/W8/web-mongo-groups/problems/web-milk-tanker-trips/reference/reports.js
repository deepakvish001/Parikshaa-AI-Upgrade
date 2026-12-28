// Both functions give a pipeline that runs on the collection `trips`.

// One line for each trip. A trip without cans stays, and its `cans` is then missing.
export function trips() {
  return [
    { $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } },
    { $group: { _id: "$_id", cans: { $sum: { $cond: ["$cans", 1, 0] } }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, trip: "$_id", cans: 1, litres: 1 } },
  ];
}

// One line for each centre.
export function centres() {
  return [
    { $unwind: "$cans" },
    { $group: { _id: "$cans.centre", cans: { $sum: 1 }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, centre: "$_id", cans: 1, litres: 1 } },
  ];
}
