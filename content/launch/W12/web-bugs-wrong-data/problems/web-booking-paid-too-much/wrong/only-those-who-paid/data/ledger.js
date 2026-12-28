import { db } from "./db.js";

export function ledger(which = {}) {
  return db.collection("payments").aggregate([
    { $group: { _id: "$booking", paid: { $sum: "$rupees" } } },
    { $lookup: { from: "bookings", localField: "_id", foreignField: "no", as: "booking" } },
    { $unwind: "$booking" },
    { $replaceWith: { $mergeObjects: ["$booking", { paid: "$paid" }] } },
    { $match: which },
    {
      $set: {
        food: { $multiply: ["$plates", "$rate"] },
        extras: { $sum: "$extras.rupees" },
      },
    },
    { $set: { total: { $subtract: [{ $add: ["$food", "$extras"] }, { $ifNull: ["$discount", 0] }] } } },
    { $sort: { date: 1, no: 1 } },
    {
      $project: {
        _id: 0, no: 1, family: 1, date: 1, total: 1, paid: 1,
        balance: { $subtract: ["$total", "$paid"] },
      },
    },
  ]).toArray();
}
