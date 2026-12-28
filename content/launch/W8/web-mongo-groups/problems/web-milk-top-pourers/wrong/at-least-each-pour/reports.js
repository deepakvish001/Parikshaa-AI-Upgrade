export function topPourers({ from, to, atLeast, top }) {
  return [
    { $match: { day: { $gte: from, $lte: to }, litres: { $gte: atLeast } } },
    { $group: { _id: "$member", litres: { $sum: "$litres" } } },
    { $sort: { litres: -1, _id: 1 } },
    { $limit: top },
    { $project: { _id: 0, member: "$_id", litres: 1 } },
  ];
}
