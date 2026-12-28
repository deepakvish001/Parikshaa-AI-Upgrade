import { db } from "./db.js";

const claims = db.collection("claims");

// Right, and dear. What does the database do before it knows which claims are wanted?
export async function writeClaims(brand, month, out) {
  if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)) return false;

  const list = await claims
    .aggregate([
      { $lookup: { from: "parts", localField: "part", foreignField: "_id", as: "found" } },
      { $set: { part: { $ifNull: [{ $first: "$found.name" }, null] } } },
      { $set: { month: { $dateToString: { date: "$closedOn", format: "%Y-%m", timezone: "+05:30" } } } },
      { $match: { brand, month } },
      { $sort: { closedOn: 1, _id: 1 } },
    ])
    .toArray();

  for (const claim of list) await out.write(claim);
  return true;
}
