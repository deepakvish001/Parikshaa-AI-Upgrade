import { db } from "./db.js";

export function ledger(which = {}) {
  return db.collection("bookings").aggregate([
    { $match: which },
    { $lookup: { from: "payments", localField: "no", foreignField: "booking", as: "payments" } },
    { $unwind: { path: "$extras", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$payments", preserveNullAndEmptyArrays: true } },
    {
      $group: {
        _id: "$no",
        family: { $first: "$family" },
        date: { $first: "$date" },
        food: { $first: { $multiply: ["$plates", "$rate"] } },
        discount: { $first: "$discount" },
        extras: { $addToSet: "$extras.rupees" },
        paid: { $addToSet: "$payments.rupees" },
      },
    },
    { $set: { extras: { $sum: "$extras" }, paid: { $sum: "$paid" } } },
    { $set: { total: { $subtract: [{ $add: ["$food", "$extras"] }, { $ifNull: ["$discount", 0] }] } } },
    { $sort: { date: 1, _id: 1 } },
    {
      $project: {
        _id: 0, no: "$_id", family: 1, date: 1, total: 1, paid: 1,
        balance: { $subtract: ["$total", "$paid"] },
      },
    },
  ]).toArray();
}
