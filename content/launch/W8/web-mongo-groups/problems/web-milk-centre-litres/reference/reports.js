// The pipeline for one day's report: a list of stages.
// Each stage gets the documents that the stage before it gave.
export function centreTotals(day) {
  return [
    { $match: { day: day } },
    { $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
  ];
}
