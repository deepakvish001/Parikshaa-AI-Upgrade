// What the cooperative owes each member. "db" has the collections
// "members", "pours" and "payments"; all money is in paise.
export async function balances(db) {
  return db
    .collection("members")
    .aggregate([
      { $lookup: { from: "pours", localField: "_id", foreignField: "member", as: "pours" } },
      { $unwind: { path: "$pours", preserveNullAndEmptyArrays: true } },
      { $lookup: { from: "payments", localField: "_id", foreignField: "member", as: "payments" } },
      { $unwind: { path: "$payments", preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: "$_id",
          name: { $first: "$name" },
          pours: { $addToSet: "$pours.paise" }, // each only once
          payments: { $addToSet: "$payments.paise" },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0, member: "$_id", name: 1,
          earned: { $sum: "$pours" }, paid: { $sum: "$payments" },
        },
      },
      { $set: { balance: { $subtract: ["$earned", "$paid"] } } },
    ])
    .toArray();
}
