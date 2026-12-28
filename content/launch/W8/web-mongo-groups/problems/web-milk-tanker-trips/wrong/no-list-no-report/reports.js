export function trips() {
  return [
    { $sort: { _id: 1 } },
    { $project: { _id: 0, trip: "$_id", cans: { $size: "$cans" }, litres: { $sum: "$cans.litres" } } },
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
