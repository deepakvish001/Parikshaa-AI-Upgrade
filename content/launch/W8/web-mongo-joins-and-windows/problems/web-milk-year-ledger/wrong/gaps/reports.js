const INDIA = "+05:30";

// The moment a month begins in India. Month 13 is January of the next year.
const startOf = (year, month) => new Date(Date.UTC(year, month - 1) - 5.5 * 60 * 60 * 1000);

// Writes the twelve pages of one year into the collection "ledger".
// year is a number: 2026 means April 2026 to March 2027.
export async function closeYear(db, year) {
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
      {
        $setWindowFields: {
          sortBy: { _id: 1 },
          output: { total: { $sum: "$litres", window: { documents: ["unbounded", "current"] } } },
        },
      },
      { $merge: { into: "ledger", on: "_id", whenMatched: "merge", whenNotMatched: "insert" } },
    ])
    .toArray();
}
