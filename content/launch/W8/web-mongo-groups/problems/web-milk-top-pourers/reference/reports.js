// The pipeline for the board of the best pourers.
// from, to: days as text, "2026-12-01". atLeast, top: numbers.
export function topPourers({ from, to, atLeast, top }) {
  return [
    { $match: { day: { $gte: from, $lte: to } } },
    { $group: { _id: "$member", litres: { $sum: "$litres" } } },
    { $match: { litres: { $gte: atLeast } } },
    { $sort: { litres: -1, _id: 1 } },
    { $limit: top },
    { $project: { _id: 0, member: "$_id", litres: 1 } },
  ];
}
