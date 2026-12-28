const lines = (name, format, from, to) => [
  { $match: { at: { $gte: new Date(`${from}T00:00:00+05:30`), $lte: new Date(`${to}T23:59:59.999+05:30`) } } },
  { $group: { _id: { $dateToString: { date: "$at", format, timezone: "+05:30" } }, litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
  { $sort: { _id: 1 } },
  { $project: { _id: 0, [name]: "$_id", litres: 1, pours: 1 } },
];

export function byDay(month) {
  return lines("day", "%Y-%m-%d", `${month}-01`, `${month}-31`);
}

export function byMonth(year) {
  return lines("month", "%Y-%m", `${year}-01-01`, `${year}-12-31`);
}
