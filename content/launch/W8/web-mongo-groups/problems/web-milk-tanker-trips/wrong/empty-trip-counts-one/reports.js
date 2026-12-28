export function trips() {
  return [
    { $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } },
    { $group: { _id: "$_id", cans: { $sum: 1 }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, trip: "$_id", cans: 1, litres: 1 } },
  ];
}

export function centres() {
  return [
    { $unwind: "$cans" },
    { $group: { _id: "$cans.centre", cans: { $sum: 1 }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, centre: "$_id", cans: 1, litres: 1 } },
  ];
}
