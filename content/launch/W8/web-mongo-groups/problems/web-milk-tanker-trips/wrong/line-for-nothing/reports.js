export function trips() {
  return [
    { $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } },
    { $group: { _id: "$_id", cans: { $sum: { $cond: ["$cans", 1, 0] } }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, trip: "$_id", cans: 1, litres: 1 } },
  ];
}

export function centres() {
  return [
    { $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } },
    { $group: { _id: "$cans.centre", cans: { $sum: { $cond: ["$cans", 1, 0] } }, litres: { $sum: "$cans.litres" } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, centre: "$_id", cans: 1, litres: 1 } },
  ];
}
