export function centreTotals(day) {
  return [
    { $match: { day: day } },
    { $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: "$pours" } } },
  ];
}
