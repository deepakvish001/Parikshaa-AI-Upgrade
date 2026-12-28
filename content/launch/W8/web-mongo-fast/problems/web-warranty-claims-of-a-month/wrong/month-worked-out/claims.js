import { db } from "./db.js";

const claims = db.collection("claims");

/** From the first moment of the month to the first moment of the next, by the shop's clock. */
function rangeOf(month) {
  const [year, number] = month.split("-").map(Number);
  const next = number === 12 ? `${year + 1}-01` : `${year}-${String(number + 1).padStart(2, "0")}`;
  const start = (text) => new Date(`${text}-01T00:00:00+05:30`);
  return { $gte: start(month), $lt: start(next) };
}

export async function writeClaims(brand, month, out) {
  if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)) return false;

  const cursor = claims.aggregate(
    [
      { $match: { brand, $expr: { $eq: [{ $dateToString: { date: "$closedOn", format: "%Y-%m", timezone: "+05:30" } }, month] } } },
      { $sort: { closedOn: 1, _id: 1 } },
      { $lookup: { from: "parts", localField: "part", foreignField: "_id", as: "part" } },
      { $set: { part: { $ifNull: [{ $first: "$part.name" }, null] } } },
    ],
    { batchSize: 50 },
  );
  for await (const claim of cursor) await out.write(claim);
  return true;
}
