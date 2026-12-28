// What the cooperative owes each member. "db" has the collections
// "members", "pours" and "payments"; all money is in paise.
export async function balances(db) {
  const total = (from) => ({
    $lookup: {
      from,
      localField: "_id",
      foreignField: "member",
      pipeline: [{ $group: { _id: null, paise: { $sum: "$paise" } } }],
      as: from,
    },
  });
  return db
    .collection("members")
    .aggregate([
      { $sort: { _id: 1 } },
      total("pours"),
      total("payments"),
      {
        $project: {
          _id: 0,
          member: "$_id",
          name: 1,
          earned: { $first: "$pours.paise" },
          paid: { $first: "$payments.paise" },
        },
      },
      { $set: { balance: { $subtract: ["$earned", "$paid"] } } },
    ])
    .toArray();
}
