export function centreTotals(day) {
  return [
    { $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
    { $match: { day: day } },
  ];
}
