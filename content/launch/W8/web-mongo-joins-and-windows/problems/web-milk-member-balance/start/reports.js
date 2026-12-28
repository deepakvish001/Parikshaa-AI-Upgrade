// What the cooperative owes each member. "db" has the collections
// "members", "pours" and "payments"; all money is in paise.
export async function balances(db) {
  return db
    .collection("members")
    .aggregate([
      { $sort: { _id: 1 } },
      { $project: { _id: 0, member: "$_id", name: 1 } },
      // Still missing: earned, paid and balance.
    ])
    .toArray();
}
