const INDIA = "+05:30";

// The moment a month begins in India. Month 13 is January of the next year.
const startOf = (year, month) => new Date(Date.UTC(year, month - 1) - 5.5 * 60 * 60 * 1000);

// "2026-04" ... "2027-03"
const monthsOf = (year) =>
  Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(year, 3 + i)).toISOString().slice(0, 7));

// Writes the twelve pages of one year into the collection "ledger".
// year is a number: 2026 means April 2026 to March 2027.
export async function closeYear(db, year) {
  const empty = monthsOf(year).map((month) => ({ _id: month, litres: 0 }));
  await db
    .collection("pours")
    .aggregate([
      { $match: { at: { $gte: startOf(year, 4), $lt: startOf(year + 1, 4) } } },
      {
        $group: {
          _id: { $dateToString: { date: "$at", format: "%Y-%m", timezone: INDIA } },
          litres: { $sum: "$litres" },
        },
      },
      // Twelve pages of 0 litres beside the real ones, then one page for each month.
      { $unionWith: { pipeline: [{ $documents: empty }] } },
      { $group: { _id: "$_id", litres: { $sum: "$litres" } } },
      {
        $setWindowFields: {
          sortBy: { _id: 1 },
          output: { total: { $sum: "$litres", window: { documents: ["unbounded", "current"] } } },
        },
      },
      { $merge: { into: "ledger", on: "_id", whenMatched: "replace", whenNotMatched: "insert" } },
    ])
    .toArray();
}
