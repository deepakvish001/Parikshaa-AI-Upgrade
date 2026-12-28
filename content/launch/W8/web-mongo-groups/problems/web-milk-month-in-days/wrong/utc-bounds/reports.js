const lines = (name, format, from, to) => [
  { $match: { at: { $gte: from, $lt: to } } },
  { $group: { _id: { $dateToString: { date: "$at", format, timezone: "Asia/Kolkata" } }, litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
  { $sort: { _id: 1 } },
  { $project: { _id: 0, [name]: "$_id", litres: 1, pours: 1 } },
];

export function byDay(month) {
  const [year, number] = month.split("-").map(Number);
  return lines("day", "%Y-%m-%d", new Date(Date.UTC(year, number - 1)), new Date(Date.UTC(year, number)));
}

export function byMonth(year) {
  return lines("month", "%Y-%m", new Date(Date.UTC(year, 0)), new Date(Date.UTC(Number(year) + 1, 0)));
}
