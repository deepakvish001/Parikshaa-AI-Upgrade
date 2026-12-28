// Both functions give a pipeline that runs on the collection `pours`.

const INDIA = "+05:30";
const AHEAD = 5.5 * 60 * 60 * 1000; // India's clock is this far ahead of UTC.

// The moment a month begins in India. Month 13 is January of the next year.
const startOf = (year, month) => new Date(Date.UTC(year, month - 1) - AHEAD);

// month is a text, "2026-12". One line for each day with a pour.
export function byDay(month) {
  const [year, number] = month.split("-").map(Number);
  return report("day", "%Y-%m-%d", startOf(year, number), startOf(year, number + 1));
}

// year is a text, "2026". One line for each month with a pour.
export function byMonth(year) {
  return report("month", "%Y-%m", startOf(Number(year), 1), startOf(Number(year) + 1, 1));
}

// From `from` up to, but not including, `to`: one line for each different label.
function report(name, format, from, to) {
  const label = { $dateToString: { date: "$at", format, timezone: INDIA } };
  return [
    { $match: { at: { $gte: from, $lt: to } } },
    { $group: { _id: label, litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, [name]: "$_id", litres: 1, pours: 1 } },
  ];
}
