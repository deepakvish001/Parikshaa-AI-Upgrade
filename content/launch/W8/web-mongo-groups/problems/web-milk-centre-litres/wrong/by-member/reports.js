export function centreTotals(day) {
  return [
    { $match: { day: day } },
    { $group: { _id: "$centre", litres: { $sum: "$litres" }, members: { $addToSet: "$member" } } },
    { $project: { litres: 1, pours: { $size: "$members" } } },
  ];
}
