// What the cooperative owes each member. "db" has the collections
// "members", "pours" and "payments"; all money is in paise.
export async function balances(db) {
  return db
    .collection("members")
    .aggregate([
      { $sort: { _id: 1 } },
      { $lookup: { from: "pours", localField: "_id", foreignField: "member", as: "pours" } },
      { $lookup: { from: "payments", localField: "_id", foreignField: "member", as: "payments" } },
      {
        $project: {
          _id: 0,
          member: "$_id",
          name: 1,
          earned: { $sum: "$pours.paise" },
          paid: { $sum: "$payments.paise" },
        },
      },
      { $set: { balance: { $subtract: ["$earned", "$paid"] } } },
    ])
    .toArray();
}
