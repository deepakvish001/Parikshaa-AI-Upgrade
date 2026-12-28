import { db } from "./db.js";

export function ledger(which = {}) {
  return db.collection("bookings").aggregate([
    { $match: which },
    { $lookup: { from: "payments", localField: "no", foreignField: "booking", as: "payments" } },
    {
      $set: {
        food: { $multiply: ["$plates", "$rate"] },
        extras: { $sum: "$extras.rupees" },
        paid: { $sum: "$payments.rupees" },
      },
    },
    { $set: { total: { $subtract: [{ $add: ["$food", "$extras"] }, "$discount"] } } },
    { $sort: { date: 1, no: 1 } },
    {
      $project: {
        _id: 0, no: 1, family: 1, date: 1, paid: 1,
        total: { $ifNull: ["$total", 0] },
        balance: { $ifNull: [{ $subtract: ["$total", "$paid"] }, 0] },
      },
    },
  ]).toArray();
}
