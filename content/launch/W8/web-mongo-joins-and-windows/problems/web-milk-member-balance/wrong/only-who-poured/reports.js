// What the cooperative owes each member. "db" has the collections
// "members", "pours" and "payments"; all money is in paise.
export async function balances(db) {
  return db
    .collection("pours")
    .aggregate([
      { $group: { _id: "$member", earned: { $sum: "$paise" } } },
      { $sort: { _id: 1 } },
      { $lookup: { from: "members", localField: "_id", foreignField: "_id", as: "who" } },
      { $unwind: "$who" },
      { $lookup: { from: "payments", localField: "_id", foreignField: "member", as: "payments" } },
      {
        $project: {
          _id: 0, member: "$_id", name: "$who.name", earned: 1,
          paid: { $sum: "$payments.paise" },
        },
      },
      { $set: { balance: { $subtract: ["$earned", "$paid"] } } },
    ])
    .toArray();
}
